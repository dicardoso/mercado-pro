"use client";

import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Button } from './Button';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({ isOpen, title, message, onConfirm, onCancel }: ConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden animate-in zoom-in-95">
        <div className="p-5">
          <div className="flex items-center gap-3 mb-3 text-amber-500">
            <AlertCircle size={24} />
            <h3 className="text-lg font-bold text-slate-800">{title}</h3>
          </div>
          <p className="text-slate-600 text-sm">{message}</p>
        </div>
        <div className="bg-slate-50 p-4 flex gap-3 border-t border-slate-100">
          <Button variant="outline" onClick={onCancel} className="py-2.5">Cancelar</Button>
          <Button variant="primary" onClick={() => { onConfirm(); onCancel(); }} className="py-2.5">Confirmar</Button>
        </div>
      </div>
    </div>
  );
}
