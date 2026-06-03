import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Users, ChefHat, Flame, Check, Dumbbell } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDiet } from '@/hooks/useDiet';
import Button from '@/components/ui/button';
import { useState } from 'react';

const difficultyMap = { easy: '简单', medium: '中等', hard: '困难' };

export default function RecipeDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { recipes, addEntry } = useDiet();
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);
  const [checkedIngredients, setCheckedIngredients] = useState<number[]>([]);

  const recipe = recipes.find(r => r.id === id);

  if (!recipe) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <p className="text-text-tertiary">食谱不存在</p>
      </div>
    );
  }

  const toggleStep = (i: number) => {
    setCheckedSteps(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
  };

  const toggleIngredient = (i: number) => {
    setCheckedIngredients(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
  };

  const handleLogToDiary = () => {
    const entry = {
      id: `diet-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      mealType: recipe.category === 'breakfast' ? 'breakfast' as const : recipe.category === 'drink' ? 'snack' as const : 'lunch' as const,
      foodName: recipe.name,
      amount: 1,
      unit: 'serving' as const,
      calories: Math.round(recipe.nutritionPerPortion.calories),
      protein: Math.round(recipe.nutritionPerPortion.protein * 10) / 10,
      carbs: Math.round(recipe.nutritionPerPortion.carbs * 10) / 10,
      fat: Math.round(recipe.nutritionPerPortion.fat * 10) / 10,
      isRecipe: true,
      recipeId: recipe.id,
    };
    addEntry(entry);
    navigate('/diet');
  };

  return (
    <div className="min-h-screen bg-bg-primary pb-8">
      {/* Header Image Area */}
      <div className="relative h-56 bg-bg-tertiary">
        <div className="absolute inset-0 flex items-center justify-center">
          <ChefHat size={48} className="text-text-tertiary" />
        </div>
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-9 h-9 bg-bg-primary/60 backdrop-blur rounded-full flex items-center justify-center z-10"
        >
          <ArrowLeft size={20} className="text-text-primary" />
        </button>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-4 -mt-6 relative z-10">
        {/* Title Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-bg-secondary rounded-radius-lg p-4 shadow-card"
        >
          <h1 className="text-xl font-bold text-text-primary mb-2">{recipe.name}</h1>
          <div className="flex items-center gap-4 text-xs text-text-tertiary">
            <span className="flex items-center gap-1"><Clock size={12} /> {recipe.prepTimeMinutes}分钟</span>
            <span className="flex items-center gap-1"><Users size={12} /> {recipe.portions}人份</span>
            <span className="flex items-center gap-1"><Flame size={12} className="text-accent-orange" /> {recipe.nutritionPerPortion.calories}千卡/份</span>
          </div>
        </motion.div>

        {/* Nutrition */}
        <div className="mt-4 bg-bg-secondary rounded-radius-lg p-4">
          <h3 className="text-sm font-semibold text-text-primary mb-3">营养成分（每份）</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-accent-blue">蛋白质 {Math.round(recipe.nutritionPerPortion.protein)}g</span>
              </div>
              <div className="h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
                <div className="h-full bg-accent-blue rounded-full" style={{ width: `${Math.min(100, (recipe.nutritionPerPortion.protein / 50) * 100)}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-accent-orange">碳水 {Math.round(recipe.nutritionPerPortion.carbs)}g</span>
              </div>
              <div className="h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
                <div className="h-full bg-accent-orange rounded-full" style={{ width: `${Math.min(100, (recipe.nutritionPerPortion.carbs / 80) * 100)}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-accent-red">脂肪 {Math.round(recipe.nutritionPerPortion.fat)}g</span>
              </div>
              <div className="h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
                <div className="h-full bg-accent-red rounded-full" style={{ width: `${Math.min(100, (recipe.nutritionPerPortion.fat / 40) * 100)}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Ingredients */}
        <div className="mt-4 bg-bg-secondary rounded-radius-lg p-4">
          <h3 className="text-sm font-semibold text-text-primary mb-3">食材清单</h3>
          <div className="space-y-2">
            {recipe.ingredients.map((ing, i) => (
              <button
                key={i}
                onClick={() => toggleIngredient(i)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-radius-md text-left transition-colors ${
                  checkedIngredients.includes(i) ? 'bg-accent-green/10' : 'bg-bg-tertiary'
                }`}
              >
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                  checkedIngredients.includes(i) ? 'bg-accent-green border-accent-green' : 'border-text-tertiary'
                }`}>
                  {checkedIngredients.includes(i) && <Check size={12} className="text-text-inverse" />}
                </div>
                <div className="flex-1 flex justify-between">
                  <span className={`text-sm ${checkedIngredients.includes(i) ? 'text-text-tertiary line-through' : 'text-text-primary'}`}>
                    {ing.foodName}
                  </span>
                  <span className="text-xs text-text-tertiary font-mono">{ing.amount}{ing.unit}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div className="mt-4 bg-bg-secondary rounded-radius-lg p-4">
          <h3 className="text-sm font-semibold text-text-primary mb-3">制作步骤</h3>
          <div className="space-y-3">
            {recipe.steps.map((step, i) => (
              <button
                key={i}
                onClick={() => toggleStep(i)}
                className={`w-full flex items-start gap-3 text-left transition-opacity ${
                  checkedSteps.includes(i) ? 'opacity-50' : 'opacity-100'
                }`}
              >
                <div className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  checkedSteps.includes(i) ? 'bg-accent-green text-text-inverse' : 'bg-bg-tertiary text-text-secondary'
                }`}>
                  {i + 1}
                </div>
                <p className={`text-sm leading-relaxed pt-1 ${checkedSteps.includes(i) ? 'line-through text-text-tertiary' : 'text-text-primary'}`}>
                  {step}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Action */}
        <div className="mt-6">
          <Button onClick={handleLogToDiary} className="w-full">
            <Dumbbell size={16} className="mr-2" /> 记录到饮食日记
          </Button>
        </div>
      </div>
    </div>
  );
}
