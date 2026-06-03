import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, X, Trash2, UtensilsCrossed, BookOpen, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PageLayout from '@/components/layout/PageLayout';
import { useDiet } from '@/hooks/useDiet';
import { useToast } from '@/hooks/useToast';
import { DietEntry, MealType } from '@/types';
import DatePicker from '@/components/ui/DatePicker';
import ProgressRing from '@/components/ui/ProgressRing';
import BottomSheet from '@/components/ui/BottomSheet';
import Button from '@/components/ui/button';
import { foodDatabase } from '@/data/seedData';

const mealLabels: Record<MealType, string> = {
  breakfast: '早餐',
  lunch: '午餐',
  dinner: '晚餐',
  snack: '加餐',
};

const mealOrder: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack'];

export default function DietDiary() {
  const navigate = useNavigate();
  const { entries, recipes, getEntriesByDate, getNutritionByDate, macroTargets, addEntry, deleteEntry } = useDiet();
  const { success } = useToast();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showAddFood, setShowAddFood] = useState(false);
  const [addFoodTab, setAddFoodTab] = useState<'search' | 'recipes'>('search');
  const [foodSearch, setFoodSearch] = useState('');
  const [selectedFood, setSelectedFood] = useState<{ name: string; nutritionPer100g: { calories: number; protein: number; carbs: number; fat: number } } | null>(null);
  const [amount, setAmount] = useState(100);
  const [expandedMeals, setExpandedMeals] = useState<MealType[]>(['breakfast', 'lunch', 'dinner']);

  const dayEntries = getEntriesByDate(selectedDate);
  const nutrition = getNutritionByDate(selectedDate);

  const mealsWithEntries = useMemo(() => {
    return mealOrder.map(meal => ({
      meal,
      label: mealLabels[meal],
      entries: dayEntries.filter(e => e.mealType === meal),
    }));
  }, [dayEntries]);

  const toggleMeal = (meal: MealType) => {
    setExpandedMeals(prev => prev.includes(meal) ? prev.filter(m => m !== meal) : [...prev, meal]);
  };

  const filteredFoods = useMemo(() => {
    if (!foodSearch.trim()) return foodDatabase;
    return foodDatabase.filter(f => f.name.toLowerCase().includes(foodSearch.toLowerCase()));
  }, [foodSearch]);

  const handleAddFood = (meal: MealType) => {
    if (!selectedFood) return;
    const ratio = amount / 100;
    const entry: DietEntry = {
      id: `diet-${Date.now()}`,
      date: selectedDate,
      mealType: meal,
      foodName: selectedFood.name,
      amount,
      unit: 'g',
      calories: Math.round(selectedFood.nutritionPer100g.calories * ratio),
      protein: Math.round(selectedFood.nutritionPer100g.protein * ratio * 10) / 10,
      carbs: Math.round(selectedFood.nutritionPer100g.carbs * ratio * 10) / 10,
      fat: Math.round(selectedFood.nutritionPer100g.fat * ratio * 10) / 10,
      isRecipe: false,
    };
    addEntry(entry);
    setSelectedFood(null);
    setAmount(100);
    setFoodSearch('');
    success('已添加食物记录');
  };

  const handleAddRecipe = (meal: MealType, recipe: typeof recipes[0]) => {
    const entry: DietEntry = {
      id: `diet-${Date.now()}`,
      date: selectedDate,
      mealType: meal,
      foodName: recipe.name,
      amount: 1,
      unit: 'serving',
      calories: Math.round(recipe.nutritionPerPortion.calories),
      protein: Math.round(recipe.nutritionPerPortion.protein * 10) / 10,
      carbs: Math.round(recipe.nutritionPerPortion.carbs * 10) / 10,
      fat: Math.round(recipe.nutritionPerPortion.fat * 10) / 10,
      isRecipe: true,
      recipeId: recipe.id,
    };
    addEntry(entry);
    success('已添加食谱记录');
  };

  const [addingToMeal, setAddingToMeal] = useState<MealType>('breakfast');

  return (
    <PageLayout title="饮食日记">
      {/* Date Picker */}
      <DatePicker selectedDate={selectedDate} onChange={setSelectedDate} />

      {/* Nutrition Summary */}
      <div className="mx-4 mb-4 bg-bg-secondary rounded-radius-xl p-4">
        <h3 className="text-sm font-medium text-text-secondary mb-3">今日营养</h3>
        <div className="grid grid-cols-4 gap-2">
          <div className="flex flex-col items-center">
            <ProgressRing size={70} progress={nutrition.calories / macroTargets.calories} color="#4ADE80">
              <div className="text-center">
                <span className="text-xs font-bold text-text-primary font-mono block">{Math.round(nutrition.calories)}</span>
                <span className="text-[8px] text-text-tertiary">/ {macroTargets.calories}</span>
              </div>
            </ProgressRing>
            <span className="text-[10px] text-text-tertiary mt-1">千卡</span>
          </div>
          <div className="flex flex-col items-center">
            <ProgressRing size={70} progress={nutrition.protein / macroTargets.protein} color="#60A5FA">
              <div className="text-center">
                <span className="text-xs font-bold text-text-primary font-mono block">{Math.round(nutrition.protein)}</span>
                <span className="text-[8px] text-text-tertiary">/ {macroTargets.protein}g</span>
              </div>
            </ProgressRing>
            <span className="text-[10px] text-text-tertiary mt-1">蛋白质</span>
          </div>
          <div className="flex flex-col items-center">
            <ProgressRing size={70} progress={nutrition.carbs / macroTargets.carbs} color="#FB923C">
              <div className="text-center">
                <span className="text-xs font-bold text-text-primary font-mono block">{Math.round(nutrition.carbs)}</span>
                <span className="text-[8px] text-text-tertiary">/ {macroTargets.carbs}g</span>
              </div>
            </ProgressRing>
            <span className="text-[10px] text-text-tertiary mt-1">碳水</span>
          </div>
          <div className="flex flex-col items-center">
            <ProgressRing size={70} progress={nutrition.fat / macroTargets.fat} color="#F87171">
              <div className="text-center">
                <span className="text-xs font-bold text-text-primary font-mono block">{Math.round(nutrition.fat)}</span>
                <span className="text-[8px] text-text-tertiary">/ {macroTargets.fat}g</span>
              </div>
            </ProgressRing>
            <span className="text-[10px] text-text-tertiary mt-1">脂肪</span>
          </div>
        </div>

        {/* Macros Bar */}
        <div className="mt-3 h-2 bg-bg-tertiary rounded-full overflow-hidden flex">
          <div className="h-full bg-accent-blue" style={{ width: `${(nutrition.protein / (nutrition.protein + nutrition.carbs + nutrition.fat || 1)) * 100}%` }} />
          <div className="h-full bg-accent-orange" style={{ width: `${(nutrition.carbs / (nutrition.protein + nutrition.carbs + nutrition.fat || 1)) * 100}%` }} />
          <div className="h-full bg-accent-red" style={{ width: `${(nutrition.fat / (nutrition.protein + nutrition.carbs + nutrition.fat || 1)) * 100}%` }} />
        </div>
      </div>

      {/* Meals */}
      <div className="px-4 space-y-3">
        {mealsWithEntries.map(({ meal, label, entries: mealEntries }) => {
          const isExpanded = expandedMeals.includes(meal);
          const mealCalories = mealEntries.reduce((s, e) => s + e.calories, 0);

          return (
            <motion.div key={meal} className="bg-bg-secondary rounded-radius-lg overflow-hidden">
              <button
                onClick={() => toggleMeal(meal)}
                className="w-full flex items-center justify-between px-4 py-3"
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-text-primary">{label}</span>
                  <span className="text-xs text-text-tertiary">{mealCalories > 0 ? `${mealCalories} 千卡` : ''}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => { e.stopPropagation(); setAddingToMeal(meal); setShowAddFood(true); }}
                    className="p-1 bg-accent-green/15 rounded-full"
                  >
                    <Plus size={14} className="text-accent-green" />
                  </button>
                  <motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
                    <ChevronDown size={18} className="text-text-tertiary" />
                  </motion.div>
                </div>
              </button>
              <AnimatePresence>
                {isExpanded && mealEntries.length > 0 && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-3 space-y-2">
                      {mealEntries.map(entry => (
                        <div
                          key={entry.id}
                          className="flex items-center justify-between bg-bg-tertiary rounded-radius-md px-3 py-2"
                        >
                          <div>
                            <span className="text-sm text-text-primary">{entry.foodName}</span>
                            <span className="text-xs text-text-tertiary ml-2">{entry.amount}{entry.unit === 'serving' ? '份' : entry.unit}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-text-secondary font-mono">{entry.calories} 千卡</span>
                            <button
                              onClick={() => deleteEntry(entry.id)}
                              className="p-1 text-text-tertiary hover:text-accent-red"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* FAB */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => { setAddingToMeal('lunch'); setShowAddFood(true); }}
        className="fixed bottom-20 right-4 w-14 h-14 bg-accent-green rounded-full flex items-center justify-center shadow-elevated z-40"
      >
        <Plus size={24} className="text-text-inverse" />
      </motion.button>

      {/* Add Food BottomSheet */}
      <BottomSheet isOpen={showAddFood} onClose={() => { setShowAddFood(false); setSelectedFood(null); }} title={`添加${mealLabels[addingToMeal]}`}>
        {!selectedFood ? (
          <>
            {/* Tabs */}
            <div className="flex gap-1 p-1 bg-bg-tertiary rounded-radius-md mb-4">
              {(['search', 'recipes'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setAddFoodTab(tab)}
                  className={`flex-1 py-2 text-sm font-medium rounded-radius-sm transition-colors flex items-center justify-center gap-1 ${
                    addFoodTab === tab ? 'bg-accent-green text-text-inverse' : 'text-text-secondary'
                  }`}
                >
                  {tab === 'search' ? <Search size={14} /> : <BookOpen size={14} />}
                  {tab === 'search' ? '搜索食物' : '我的食谱'}
                </button>
              ))}
            </div>

            {addFoodTab === 'search' ? (
              <>
                <div className="relative mb-3">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" />
                  <input
                    type="text"
                    value={foodSearch}
                    onChange={e => setFoodSearch(e.target.value)}
                    placeholder="搜索食物..."
                    className="w-full h-10 pl-10 pr-4 bg-bg-tertiary border border-border-subtle rounded-radius-md text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent-green focus:outline-none"
                  />
                </div>
                <div className="space-y-1 max-h-[400px] overflow-y-auto">
                  {filteredFoods.map((food, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedFood(food)}
                      className="w-full flex items-center justify-between px-3 py-2.5 bg-bg-tertiary rounded-radius-md text-left"
                    >
                      <span className="text-sm text-text-primary">{food.name}</span>
                      <span className="text-xs text-text-tertiary font-mono">{food.nutritionPer100g.calories}千卡/100g</span>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="space-y-2">
                {recipes.map(recipe => (
                  <button
                    key={recipe.id}
                    onClick={() => handleAddRecipe(addingToMeal, recipe)}
                    className="w-full flex items-center justify-between px-3 py-3 bg-bg-tertiary rounded-radius-md text-left"
                  >
                    <div>
                      <span className="text-sm text-text-primary block">{recipe.name}</span>
                      <span className="text-xs text-text-tertiary">{recipe.nutritionPerPortion.calories}千卡/份</span>
                    </div>
                    <Plus size={16} className="text-accent-green" />
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="space-y-4">
            <div className="text-center">
              <h4 className="text-lg font-semibold text-text-primary">{selectedFood.name}</h4>
              <p className="text-xs text-text-tertiary">每100g: {selectedFood.nutritionPer100g.calories}千卡 · P:{selectedFood.nutritionPer100g.protein}g · C:{selectedFood.nutritionPer100g.carbs}g · F:{selectedFood.nutritionPer100g.fat}g</p>
            </div>
            <div>
              <label className="text-sm text-text-secondary mb-1 block">份量 (g)</label>
              <div className="flex items-center bg-bg-tertiary rounded-radius-md">
                <button onClick={() => setAmount(Math.max(10, amount - 10))} className="px-4 py-3 text-accent-green font-bold">-</button>
                <input
                  type="number"
                  value={amount}
                  onChange={e => setAmount(Number(e.target.value))}
                  className="flex-1 text-center text-text-primary font-mono bg-transparent outline-none"
                />
                <button onClick={() => setAmount(amount + 10)} className="px-4 py-3 text-accent-green font-bold">+</button>
              </div>
            </div>
            <div className="bg-bg-tertiary rounded-radius-md p-3 text-center">
              <span className="text-xs text-text-tertiary">预估摄入: </span>
              <span className="text-sm font-bold text-accent-green font-mono">
                {Math.round(selectedFood.nutritionPer100g.calories * (amount / 100))} 千卡
              </span>
            </div>
            <Button onClick={() => handleAddFood(addingToMeal)} className="w-full">确认添加</Button>
            <Button variant="ghost" onClick={() => setSelectedFood(null)} className="w-full">返回</Button>
          </div>
        )}
      </BottomSheet>
    </PageLayout>
  );
}


