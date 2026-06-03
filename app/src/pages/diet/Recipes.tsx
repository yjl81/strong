import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, X, Clock, ChefHat, Flame } from 'lucide-react';
import { motion } from 'framer-motion';
import PageLayout from '@/components/layout/PageLayout';
import { useDiet } from '@/hooks/useDiet';

const categories = [
  { value: 'all', label: '全部' },
  { value: 'breakfast', label: '早餐' },
  { value: 'main', label: '正餐' },
  { value: 'snack', label: '加餐' },
  { value: 'drink', label: '饮品' },
];

const difficultyMap = { easy: '简单', medium: '中等', hard: '困难' };
const categoryMap = { breakfast: '早餐', main: '正餐', snack: '加餐', drink: '饮品' };

export default function Recipes() {
  const navigate = useNavigate();
  const { recipes } = useDiet();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredRecipes = recipes.filter(r => {
    const matchCategory = activeCategory === 'all' || r.category === activeCategory;
    const matchSearch = !search.trim() || r.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <PageLayout
      title="我的食谱"
      rightAction={
        <button onClick={() => navigate('/diet/recipe/new')} className="p-2 active:bg-bg-tertiary rounded-full">
          <Plus size={22} className="text-accent-green" />
        </button>
      }
    >
      {/* Search */}
      <div className="px-4 mb-3">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="搜索食谱..."
            className="w-full h-11 pl-10 pr-10 bg-bg-tertiary border border-border-subtle rounded-full text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent-green focus:outline-none transition-colors"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X size={16} className="text-text-tertiary" />
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto px-4 pb-3 scrollbar-hide">
        {categories.map(c => (
          <button
            key={c.value}
            onClick={() => setActiveCategory(c.value)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeCategory === c.value ? 'bg-accent-green text-text-inverse' : 'bg-bg-tertiary text-text-secondary'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Recipe Grid */}
      <div className="px-4 grid grid-cols-2 gap-3">
        {filteredRecipes.map(recipe => (
          <motion.div
            key={recipe.id}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(`/diet/recipe/${recipe.id}`)}
            className="bg-bg-secondary rounded-radius-lg overflow-hidden cursor-pointer"
          >
            {/* Image Placeholder */}
            <div className="aspect-[16/10] bg-bg-tertiary flex items-center justify-center">
              <ChefHat size={28} className="text-text-tertiary" />
            </div>
            {/* Info */}
            <div className="p-3">
              <h4 className="text-sm font-medium text-text-primary line-clamp-2 min-h-[2.5rem]">{recipe.name}</h4>
              <div className="flex items-center gap-2 mt-2 text-[10px] text-text-tertiary">
                <span className="flex items-center gap-0.5"><Clock size={10} /> {recipe.prepTimeMinutes}分钟</span>
                <span>{difficultyMap[recipe.difficulty]}</span>
              </div>
              <div className="flex items-center gap-1 mt-1.5">
                <Flame size={10} className="text-accent-orange" />
                <span className="text-[10px] text-text-secondary font-mono">{recipe.nutritionPerPortion.calories}千卡/份</span>
              </div>
              <div className="flex gap-1 mt-2">
                <span className="text-[9px] px-1.5 py-0.5 bg-accent-blue/15 text-accent-blue rounded-full">P:{Math.round(recipe.nutritionPerPortion.protein)}g</span>
                <span className="text-[9px] px-1.5 py-0.5 bg-accent-orange/15 text-accent-orange rounded-full">C:{Math.round(recipe.nutritionPerPortion.carbs)}g</span>
                <span className="text-[9px] px-1.5 py-0.5 bg-accent-red/15 text-accent-red rounded-full">F:{Math.round(recipe.nutritionPerPortion.fat)}g</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredRecipes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-text-tertiary text-sm">暂无食谱</p>
        </div>
      )}
    </PageLayout>
  );
}
