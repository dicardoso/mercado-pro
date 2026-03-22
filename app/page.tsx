"use client";

import React from 'react';
import { ShoppingCart, Upload, History } from 'lucide-react';

import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { JsonImporter } from '@/components/features/import/JsonImporter';
import { ShoppingTab } from '@/components/features/shopping/ShoppingTab';
import { HistoryTab } from '@/components/features/history/HistoryTab';

import { useAppEngine } from '@/hooks/useAppEngine';
import { AIImportData } from '@/types';

export default function AppRoot() {
  const { state, actions } = useAppEngine();
  const hasActiveTrip = state.currentTrip.status === 'active' && state.currentTrip.items.length > 0;

  const handleImportWithConfirmation = (parsedData: AIImportData) => {
    actions.showModal(
      'Confirmar importacao',
      'Deseja importar esta lista? Isso vai iniciar uma nova compra.',
      () => actions.importList(parsedData)
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      {/* Modal Global */}
      <ConfirmModal 
        isOpen={state.modalConfig.isOpen}
        title={state.modalConfig.title}
        message={state.modalConfig.message}
        onConfirm={state.modalConfig.onConfirm}
        onCancel={actions.closeModal}
      />

      {/* Layout Global: Header */}
      <header className="bg-white text-slate-800 p-4 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] sticky top-0 z-20">
        <div className="max-w-md mx-auto flex items-center justify-center">
          <h1 className="text-xl font-black tracking-tight flex items-center gap-2">
            <span className="bg-emerald-500 text-white p-1.5 rounded-lg shadow-sm">
              <ShoppingCart size={18} />
            </span>
            Mercado<span className="text-emerald-500">Pro</span>
          </h1>
        </div>
      </header>

      {/* Area de Roteamento de Componentes */}
      <main className="flex-1 max-w-md w-full mx-auto p-4 pb-28">
        {state.activeTab === 'import' && (
          <JsonImporter onImportSuccess={handleImportWithConfirmation} />
        )}
        
        {state.activeTab === 'shopping' && (
          <ShoppingTab 
            trip={state.currentTrip} 
            actions={actions} 
            isLoading={state.isLoading} 
          />
        )}
        
        {state.activeTab === 'history' && (
          <HistoryTab history={state.history} />
        )}
      </main>

      {/* Layout Global: Navegação Inferior */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-30 pb-safe shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)]">
        <div className="max-w-md mx-auto flex justify-around p-1.5">
          <button 
            disabled={hasActiveTrip}
            onClick={() => actions.setActiveTab('import')}
            className={`flex flex-col items-center p-2 rounded-xl transition-all flex-1 ${
              hasActiveTrip
                ? 'text-slate-300 bg-slate-100 cursor-not-allowed'
                : state.activeTab === 'import'
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Upload size={22} className="mb-1" />
            <span className="text-[10px] font-bold uppercase tracking-wider">JSON IA</span>
          </button>
          
          <button 
            onClick={() => actions.setActiveTab('shopping')}
            className={`flex flex-col items-center p-2 rounded-xl transition-all flex-1 ${
              state.activeTab === 'shopping' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            }`}
          >
            <ShoppingCart size={22} className="mb-1" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Comprar</span>
          </button>
          
          <button 
            onClick={() => actions.setActiveTab('history')}
            className={`flex flex-col items-center p-2 rounded-xl transition-all flex-1 ${
              state.activeTab === 'history' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            }`}
          >
            <History size={22} className="mb-1" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Histórico</span>
          </button>
        </div>
      </nav>
    </div>
  );
}