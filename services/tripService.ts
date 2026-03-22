import { ShoppingItem, Trip, TripDB } from '@/types';
import { supabase } from './supabaseService';

export const tripService = {
  async createActiveTrip(tripData: Trip) {
    try {
      const { error: tripError } = await supabase.from('trips').insert([{
        id: tripData.id,
        title: tripData.title,
        status: 'active'
      }]);
      if (tripError) throw tripError;

      if (tripData.items && tripData.items.length > 0) {
        const itemsToSave = tripData.items.map((item: ShoppingItem) => ({
          id: item.id,
          trip_id: tripData.id,
          name: item.name,
          category: item.category,
          completed: item.completed
        }));
        const { error: itemsError } = await supabase.from('items').insert(itemsToSave);
        if (itemsError) throw itemsError;
      }
    } catch (error) {
      console.error("Erro ao criar lista ativa:", error);
    }
  },

  async updateItemStatus(itemId: string, completed: boolean) {
    const { error } = await supabase.from('items').update({ completed }).eq('id', itemId);
    if (error) console.error("Erro ao atualizar item:", error);
  },

  async deleteItem(itemId: string) {
    const { error } = await supabase.from('items').delete().eq('id', itemId);
    if (error) console.error("Erro ao deletar item:", error);
  },

  async finishActiveTrip(tripId: string, totalCost: number) {
    const { error } = await supabase.from('trips').update({ 
      status: 'finished', 
      total_cost: totalCost 
    }).eq('id', tripId);
    
    if (error) console.error("Erro ao finalizar compra:", error);
  },

  async getActiveTrip(): Promise<TripDB | null> {
    try {
      const { data, error } = await supabase
        .from('trips')
        .select('*, items(*)')
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(1)
        .single();
        
      if (error && error.code !== 'PGRST116') throw error;
      return data as TripDB | null;
    } catch {
      return null;
    }
  },

  async getTripHistory(): Promise<Trip[]> {
    try {
      const { data, error } = await supabase
        .from('trips')
        .select('*, items(*)')
        .eq('status', 'finished')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      const typedData = (data ?? []) as TripDB[];

      return typedData.map((trip) => ({
        id: trip.id,
        title: trip.title,
        date: new Date(trip.created_at).toLocaleDateString('pt-BR'),
        totalCost: trip.total_cost ?? 0,
        status: trip.status,
        items: trip.items || []
      }));
    } catch (error) {
      console.error("Erro ao buscar histórico:", error);
      return [];
    }
  }
};