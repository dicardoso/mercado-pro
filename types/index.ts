export interface ShoppingItem {
  id: string;
  trip_id?: string;
  name: string;
  category: string;
  completed: boolean;
}

export interface Trip {
  id: string;
  title: string;
  date: string;
  status: 'active' | 'finished';
  totalCost?: number | string;
  items: ShoppingItem[];
}

export interface TripDB {
  id: string;
  title: string;
  status: 'active' | 'finished';
  created_at: string;
  total_cost: number | null;
  items?: ShoppingItem[];
}

export interface AIImportData {
  title?: string;
  items: {
    name: string;
    category: string;
  }[];
}