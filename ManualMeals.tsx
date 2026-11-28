import React, { useEffect, useState } from 'react';
import { Loader2, Pin, Plus, Trash2, Utensils } from 'lucide-react';
import { ManualMeal } from '../types';
import { mockDb } from '../services/mockDb';

interface ManualMealsProps {
  userId: string;
}

const ManualMeals: React.FC<ManualMealsProps> = ({ userId }) => {
  const [meals, setMeals] = useState<ManualMeal[]>([]);
  const [newMealName, setNewMealName] = useState('');
  const [loading, setLoading] = useState(true);

  const loadMeals = async () => {
    setLoading(true);
    setMeals(await mockDb.manualMeals.list(userId));
    setLoading(false);
  };

  useEffect(() => { void loadMeals(); }, [userId]);

  const addMeal = async (event: React.FormEvent) => {
    event.preventDefault();
    const name = newMealName.trim();
    if (!name) return;
    const meal = await mockDb.manualMeals.add({ user_id: userId, name });
    setMeals((current) => [...current, meal]);
    setNewMealName('');
  };

  const pinMeal = async (meal: ManualMeal) => {
    const firstCreatedAt = meals[0]?.created_at ?? Date.now();
    const pinnedMeal = { ...meal, created_at: firstCreatedAt - 1 };
    setMeals((current) => [pinnedMeal, ...current.filter((item) => item.id !== meal.id)]);
    await mockDb.manualMeals.update(meal.id, { created_at: pinnedMeal.created_at });
  };

  const deleteMeal = async (id: string) => {
    setMeals((current) => current.filter((meal) => meal.id !== id));
    await mockDb.manualMeals.delete(id);
  };

  if (loading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin text-orange-600" /></div>;

  return (
    <div className="pb-24">
      <div className="px-4 pt-4 mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2"><Utensils size={24} className="text-orange-600" />Comidas</h2>
      </div>

      <div className="px-4 mb-6">
        <form onSubmit={addMeal} className="flex gap-2">
          <input type="text" value={newMealName} onChange={(event) => setNewMealName(event.target.value)} placeholder="Añadir comida" className="flex-1 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none shadow-sm" />
          <button type="submit" disabled={!newMealName.trim()} className="bg-orange-600 text-white p-2 rounded-lg hover:bg-orange-700 disabled:opacity-50 transition-colors" aria-label="Añadir comida"><Plus size={24} /></button>
        </form>
      </div>

      <div className="space-y-2 px-4">
        {meals.length === 0 ? <div className="text-center py-10 text-gray-400"><Utensils size={48} className="mx-auto mb-2 opacity-20" /><p>Aún no hay comidas guardadas.</p></div> : meals.map((meal, index) => (
          <div key={meal.id} className="flex items-center p-3 rounded-lg border border-gray-200 bg-white shadow-sm">
            <button type="button" onClick={() => void pinMeal(meal)} disabled={index === 0} className="text-gray-400 hover:text-orange-600 disabled:opacity-30 p-1 mr-3" aria-label={`Fijar ${meal.name}`} title="Poner al principio"><Pin size={18} /></button>
            <span className="flex-1 font-medium text-gray-800">{meal.name}</span>
            <button type="button" onClick={() => void deleteMeal(meal.id)} className="text-gray-300 hover:text-red-500 p-1" aria-label={`Eliminar ${meal.name}`} title="Eliminar"><Trash2 size={18} /></button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManualMeals;
