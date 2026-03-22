/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from 'react';
import { ShoppingCart, Check, Trash2, Receipt } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ShoppingItem, Trip } from '@/types';

interface ShoppingTabProps {
  trip: Trip;
  actions: any;
  isLoading: boolean;
}

export function ShoppingTab({ trip, actions, isLoading }: ShoppingTabProps) {
  const [checkoutTotal, setCheckoutTotal] = useState("");

  const handleFinishClick = () => {
    if (trip.items.length === 0) return;
    const value = parseFloat(checkoutTotal.replace(',', '.')) || 0;

    if (value === 0) {
      actions.showModal(
        "Valor zerado", 
        "Você não informou o valor total. Deseja salvar a compra com o valor de R$ 0,00?", 
        () => actions.finishTrip(0)
      );
    } else {
      actions.finishTrip(value);
    }
  };

  const completedCount = trip.items.filter((i: ShoppingItem) => i.completed).length;
  const progress = trip.items.length === 0 ? 0 : Math.round((completedCount / trip.items.length) * 100);

  const groupedItems = trip.items.reduce((acc: any, item: ShoppingItem) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  if (trip.items.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 shadow-sm border-dashed">
        <ShoppingCart size={48} className="mx-auto text-slate-200 mb-4" />
        <h3 className="text-lg font-semibold text-slate-700">Carrinho Vazio</h3>
        <p className="text-slate-500 text-sm mt-1 mb-5">Importe um JSON para começar.</p>
        <button onClick={() => actions.setActiveTab('import')} className="text-blue-600 font-medium hover:underline bg-blue-50 px-4 py-2 rounded-lg">
          Ir para Importação
        </button>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in space-y-4">
      {/* Header Progresso */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800">{trip.title}</h2>
        <div className="mt-3">
          <div className="flex justify-between text-xs text-slate-500 font-medium mb-1.5">
            <span>{completedCount} de {trip.items.length} itens</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div className="bg-emerald-500 h-2 rounded-full transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </div>

      {/* Lista de Itens */}
      {Object.entries(groupedItems).map(([category, items]: [string, any]) => (
        <div key={category} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 px-4 py-3 border-b border-slate-100">
            <h3 className="font-semibold text-slate-700 text-sm uppercase tracking-wider">{category}</h3>
          </div>
          <div className="divide-y divide-slate-50">
            {items.map((item: ShoppingItem) => (
              <div key={item.id} className={`flex items-center p-1 transition-colors ${item.completed ? 'bg-emerald-50/40' : 'hover:bg-slate-50'}`}>
                <div onClick={() => actions.toggleItem(item.id)} className="flex items-center gap-3 flex-1 p-3 cursor-pointer">
                  <div className={`w-7 h-7 shrink-0 rounded-full border-2 flex items-center justify-center transition-all ${item.completed ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300'}`}>
                    {item.completed && <Check size={16} className="text-white" />}
                  </div>
                  <span className={`flex-1 font-medium text-[16px] transition-colors ${item.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                    {item.name}
                  </span>
                </div>
                <button onClick={() => actions.deleteItem(item.id)} className="p-3 text-slate-300 hover:text-red-500 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Checkout Section */}
      <div className="bg-slate-800 p-5 rounded-2xl shadow-lg text-white mt-8">
        <h3 className="font-semibold text-slate-200 mb-4 flex items-center gap-2">
          <Receipt size={20} className="text-emerald-400"/> Finalizar Compra
        </h3>
        <div className="mb-4">
          <label className="block text-xs text-slate-400 font-medium mb-1.5 uppercase tracking-wide">
            Valor Total no Caixa (R$)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">R$</span>
            <input
              type="number"
              min="0" step="0.01" placeholder="0,00"
              value={checkoutTotal}
              onChange={(e) => setCheckoutTotal(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-lg font-bold text-white focus:ring-2 focus:ring-emerald-500 outline-none placeholder:text-slate-600"
            />
          </div>
        </div>
        <Button variant="success" onClick={handleFinishClick} disabled={isLoading}>
          {isLoading ? 'Salvando...' : <><Check size={20} strokeWidth={3} /> Salvar no Histórico</>}
        </Button>
      </div>
    </div>
  );
}