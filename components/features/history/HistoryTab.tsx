"use client";

import React from 'react';
import { History, Receipt, CheckCircle2 } from 'lucide-react';
import { utils } from '@/utils/validators';
import { Trip } from '@/types';

interface HistoryTabProps {
  history: Trip[];
}

export function HistoryTab({ history }: HistoryTabProps) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4">
      <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
        <History size={24} className="text-indigo-500"/> Meus Gastos
      </h2>

      {history.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 shadow-sm border-dashed">
          <Receipt size={48} className="mx-auto text-slate-200 mb-4" />
          <p className="text-slate-500">Nenhuma compra finalizada.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((trip: Trip) => (
            <div key={trip.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex justify-between items-center group cursor-pointer hover:border-indigo-200 transition-colors">
              <div>
                <h3 className="font-bold text-slate-800">{trip.title}</h3>
                <p className="text-sm text-slate-500">{trip.date} • {trip.items.length} itens</p>
              </div>
              <div className="text-right">
                <p className="font-black text-lg text-slate-800">
                  <span className="text-xs text-slate-400 font-normal mr-1">R$</span>
                  {utils.formatCurrency(trip.totalCost)}
                </p>
                <div className="flex items-center justify-end text-emerald-500 mt-1 gap-1">
                  <CheckCircle2 size={14} /> <span className="text-[10px] uppercase font-bold tracking-wider">Salvo</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}