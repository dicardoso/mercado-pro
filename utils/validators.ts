import { AIImportData } from '@/types';

type ValidationResult =
  | { success: true; data: AIImportData }
  | { success: false; error: string };

export const utils = {
  formatCurrency: (value: string | number | undefined) => {
    return Number(value).toFixed(2).replace('.', ',');
  },
  
  validateAndParseJSON: (jsonString: string): ValidationResult => {
    try {
      const parsed = JSON.parse(jsonString) as AIImportData;
      if (!parsed.items || !Array.isArray(parsed.items)) {
        throw new Error("Formato inválido: O JSON precisa ter uma propriedade 'items' (array).");
      }
      return { success: true, data: parsed };
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "JSON inválido. Verifique a sintaxe.";
      return { success: false, error: errorMessage };
    }
  }
};