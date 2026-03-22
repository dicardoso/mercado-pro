/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from 'react';
import { Upload, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { utils } from '@/utils/validators';

const exampleJSON = `{\n  "title": "Feira da Semana",\n  "items": [\n    { "name": "Tomate", "category": "Hortifruti" },\n    { "name": "Arroz", "category": "Mercearia" },\n    { "name": "Sabão", "category": "Limpeza" }\n  ]\n}`;

interface JsonImporterProps {
  onImportSuccess: (data: any) => void;
}

export function JsonImporter({ onImportSuccess }: JsonImporterProps) {
  const [jsonInput, setJsonInput] = useState(exampleJSON);
  const [error, setError] = useState("");

  const handleProcessClick = () => {
    const result = utils.validateAndParseJSON(jsonInput);
    if (result.success) {
      setError("");
      onImportSuccess(result.data);
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4">
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-2">
          <Upload size={20} className="text-blue-500"/> Importar da IA
        </h2>
        <p className="text-sm text-slate-500 mb-4">
          Cole o JSON gerado pela IA aqui. As categorias serão criadas automaticamente.
        </p>
        <textarea
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          className="w-full h-56 p-4 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none resize-none shadow-inner"
        />
        {error && <p className="text-red-500 text-sm mt-2 flex items-center gap-1"><AlertCircle size={14}/> {error}</p>}
        
        <Button onClick={handleProcessClick} className="mt-4">
          Gerar Lista de Compras
        </Button>
      </div>
    </div>
  );
}