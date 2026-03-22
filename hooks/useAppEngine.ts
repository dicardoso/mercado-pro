import { useState, useEffect } from "react";
import { tripService } from "../services/tripService"; 
import { AIImportData, Trip } from "@/types";

export function useAppEngine() {
  const [activeTab, setActiveTab] = useState('import');
  const [history, setHistory] = useState<Trip[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: (() => void);
  }>({ isOpen: false, title: '', message: '', onConfirm: () => {} });

  const initialTrip: Trip = {
    id: crypto.randomUUID(),
    title: "Nova Compra",
    date: new Date().toLocaleDateString('pt-BR'),
    status: 'active',
    items: []
  };

  const [currentTrip, setCurrentTrip] = useState<Trip>(initialTrip);

  useEffect(() => {
    async function fetchInitialData() {
      const activeDBTrip = await tripService.getActiveTrip();
      if (activeDBTrip) {
        setCurrentTrip({
          id: activeDBTrip.id,
          title: activeDBTrip.title,
          date: new Date(activeDBTrip.created_at).toLocaleDateString('pt-BR'),
          status: 'active',
          items: activeDBTrip.items ?? []
        });
        setActiveTab('shopping');
      }

      const dbHistory = await tripService.getTripHistory();
      setHistory(dbHistory);
    }
    fetchInitialData();
  }, []);

  const importList = async (parsedData: AIImportData) => {
    const tripId = crypto.randomUUID();
    const newItems = parsedData.items.map((item) => ({
      id: crypto.randomUUID(),
      name: item.name,
      category: item.category || "Outros",
      completed: false
    }));

    const newTrip: Trip = {
      id: tripId,
      title: parsedData.title || "Lista Importada",
      date: new Date().toLocaleDateString('pt-BR'),
      status: 'active',
      items: newItems
    };

    setCurrentTrip(newTrip);
    setActiveTab('shopping');

    await tripService.createActiveTrip(newTrip);
  };

  const toggleItem = (id: string) => {
    const itemToToggle = currentTrip.items.find(item => item.id === id);
    if (!itemToToggle) return;
    const newStatus = !itemToToggle.completed;

    setCurrentTrip(prev => ({
      ...prev,
      items: prev.items.map(item => item.id === id ? { ...item, completed: newStatus } : item)
    }));

    tripService.updateItemStatus(id, newStatus);
  };

  const deleteItem = (id: string) => {
    setCurrentTrip(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id)
    }));

    tripService.deleteItem(id);
  };

  const finishTrip = async (totalValue: number) => {
    setIsLoading(true);
    
    await tripService.finishActiveTrip(currentTrip.id, totalValue);
    
    const newHistory = await tripService.getTripHistory();
    setHistory(newHistory);
    
    setCurrentTrip({
      id: crypto.randomUUID(),
      title: "Nova Compra",
      date: new Date().toLocaleDateString('pt-BR'),
      status: 'active',
      items: []
    });
    
    setIsLoading(false);
    setActiveTab('history');
  };

  const showModal = (title: string, message: string, onConfirm: () => void) => {
    setModalConfig({ isOpen: true, title, message, onConfirm });
  };

  const closeModal = () => setModalConfig({ ...modalConfig, isOpen: false });

  return {
    state: { activeTab, currentTrip, history, isLoading, modalConfig },
    actions: { setActiveTab, importList, toggleItem, deleteItem, finishTrip, showModal, closeModal }
  };
}