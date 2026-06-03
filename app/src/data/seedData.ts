import { Exercise, TrainingPlan, Recipe, NutritionInfo } from '@/types';

export const initialExercises: Exercise[] = [
  { id: 'ex-001', name: '杠铃卧推', muscleGroup: 'chest', equipment: 'barbell', difficulty: 'intermediate', type: 'compound', description: '平躺在卧推凳上，双手握住杠铃，缓慢下放至胸部后推起。' },
  { id: 'ex-002', name: '哑铃飞鸟', muscleGroup: 'chest', equipment: 'dumbbell', difficulty: 'intermediate', type: 'isolation', description: '平躺在卧推凳上，双手持哑铃向两侧展开，感受胸肌拉伸后合拢。' },
  { id: 'ex-003', name: '上斜哑铃卧推', muscleGroup: 'chest', equipment: 'dumbbell', difficulty: 'intermediate', type: 'compound', description: '上斜凳上持哑铃从肩部上方推起，专注上胸刺激。' },
  { id: 'ex-004', name: '绳索夹胸', muscleGroup: 'chest', equipment: 'cable', difficulty: 'beginner', type: 'isolation', description: '站在龙门架中间，双手持绳索把手向前下方夹紧胸肌。' },
  { id: 'ex-005', name: '俯卧撑', muscleGroup: 'chest', equipment: 'bodyweight', difficulty: 'beginner', type: 'compound', description: '双手撑地，身体保持直线，缓慢下放后推起身体。' },
  { id: 'ex-006', name: '引体向上', muscleGroup: 'back', equipment: 'bodyweight', difficulty: 'intermediate', type: 'compound', description: '双手握住单杠，利用背部力量将身体拉起至下巴过杠。' },
  { id: 'ex-007', name: '杠铃划船', muscleGroup: 'back', equipment: 'barbell', difficulty: 'intermediate', type: 'compound', description: '俯身约45度，双手正握杠铃拉向腹部，收紧背部肌肉。' },
  { id: 'ex-008', name: '高位下拉', muscleGroup: 'back', equipment: 'cable', difficulty: 'beginner', type: 'compound', description: '坐在高位下拉机前，双手宽握拉杆拉至胸部上方。' },
  { id: 'ex-009', name: '坐姿划船', muscleGroup: 'back', equipment: 'cable', difficulty: 'beginner', type: 'compound', description: '坐在划船机上，双手握住V把，将把手拉向腹部。' },
  { id: 'ex-010', name: '直臂下压', muscleGroup: 'back', equipment: 'cable', difficulty: 'beginner', type: 'isolation', description: '双手握住绳索，手臂伸直将绳索从高位向下压。' },
  { id: 'ex-011', name: '哑铃侧平举', muscleGroup: 'shoulders', equipment: 'dumbbell', difficulty: 'beginner', type: 'isolation', description: '双手持哑铃向两侧抬起至肩高，专注中束刺激。' },
  { id: 'ex-012', name: '坐姿哑铃推举', muscleGroup: 'shoulders', equipment: 'dumbbell', difficulty: 'intermediate', type: 'compound', description: '坐在直角凳上，双手持哑铃从肩部推至头顶上方。' },
  { id: 'ex-013', name: '面拉', muscleGroup: 'shoulders', equipment: 'cable', difficulty: 'beginner', type: 'isolation', description: '将绳索拉向面部两侧，专注后束三角肌。' },
  { id: 'ex-014', name: '哑铃弯举', muscleGroup: 'arms', equipment: 'dumbbell', difficulty: 'beginner', type: 'isolation', description: '站立双手持哑铃，弯曲肘部将哑铃举向肩部。' },
  { id: 'ex-015', name: '绳索下压', muscleGroup: 'arms', equipment: 'cable', difficulty: 'beginner', type: 'isolation', description: '双手握住绳索，将绳索从高位向下压至大腿。' },
  { id: 'ex-016', name: '杠铃弯举', muscleGroup: 'arms', equipment: 'barbell', difficulty: 'beginner', type: 'isolation', description: '双手与肩宽握住杠铃，弯曲肘部举起杠铃。' },
  { id: 'ex-017', name: '仰卧臂屈伸', muscleGroup: 'arms', equipment: 'dumbbell', difficulty: 'intermediate', type: 'isolation', description: '平躺在凳上，双手持哑铃从额头上方弯曲肘部下放。' },
  { id: 'ex-018', name: '深蹲', muscleGroup: 'legs', equipment: 'barbell', difficulty: 'intermediate', type: 'compound', description: '杠铃置于斜方肌上，下蹲至大腿平行地面后站起。' },
  { id: 'ex-019', name: '罗马尼亚硬拉', muscleGroup: 'legs', equipment: 'barbell', difficulty: 'intermediate', type: 'compound', description: '双手正握杠铃，微屈膝盖，髋部后推下放杠铃至小腿中部。' },
  { id: 'ex-020', name: '腿举', muscleGroup: 'legs', equipment: 'machine', difficulty: 'beginner', type: 'compound', description: '坐在腿举机上，双脚踩在踏板上将重量推起。' },
  { id: 'ex-021', name: '腿弯举', muscleGroup: 'legs', equipment: 'machine', difficulty: 'beginner', type: 'isolation', description: '俯卧在腿弯举机上，弯曲膝盖将滚垫拉向臀部。' },
  { id: 'ex-022', name: '腿屈伸', muscleGroup: 'legs', equipment: 'machine', difficulty: 'beginner', type: 'isolation', description: '坐在腿屈伸机上，伸直膝盖将滚垫向上抬起。' },
  { id: 'ex-023', name: '提踵', muscleGroup: 'legs', equipment: 'machine', difficulty: 'beginner', type: 'isolation', description: '站在提踵机上，抬起脚跟感受小腿收缩。' },
  { id: 'ex-024', name: '平板支撑', muscleGroup: 'core', equipment: 'bodyweight', difficulty: 'beginner', type: 'isolation', description: '前臂撑地，身体保持一条直线，收紧核心肌群。' },
  { id: 'ex-025', name: '卷腹', muscleGroup: 'core', equipment: 'bodyweight', difficulty: 'beginner', type: 'isolation', description: '仰卧屈膝，利用腹部力量将肩部抬离地面。' },
  { id: 'ex-026', name: '俄罗斯转体', muscleGroup: 'core', equipment: 'bodyweight', difficulty: 'beginner', type: 'isolation', description: '坐姿双脚离地，双手合拢左右转体触地。' },
  { id: 'ex-027', name: '跑步机', muscleGroup: 'cardio', equipment: 'machine', difficulty: 'beginner', type: 'compound', description: '在跑步机上进行有氧跑步训练。' },
  { id: 'ex-028', name: '椭圆机', muscleGroup: 'cardio', equipment: 'machine', difficulty: 'beginner', type: 'compound', description: '使用椭圆机进行低冲击有氧训练。' },
  { id: 'ex-029', name: '划船机', muscleGroup: 'cardio', equipment: 'machine', difficulty: 'beginner', type: 'compound', description: '使用划船机进行全身有氧训练。' },
];

const generateSchedule = (planId: string, frequency: number, weeks: number, exercisePool: { exId: string; sets: number; reps: number; rest: number }[][]): TrainingPlan['schedule'] => {
  const schedule: TrainingPlan['schedule'] = [];
  for (let w = 1; w <= weeks; w++) {
    const days = exercisePool.map((exercises, idx) => ({
      dayOfWeek: [1, 2, 3, 4, 5, 6, 0][idx], // Mon, Tue, Wed, Thu, Fri, Sat, Sun
      isRestDay: false,
      name: `训练日 ${idx + 1}`,
      exercises: exercises.map(e => ({
        exerciseId: e.exId,
        sets: e.sets,
        reps: e.reps,
        restSeconds: e.rest,
      })),
    }));
    // Fill rest days
    const allDays: typeof days = [];
    for (let d = 0; d < 7; d++) {
      const found = days.find(dy => dy.dayOfWeek === d);
      if (found) {
        allDays.push(found);
      } else {
        allDays.push({ dayOfWeek: d, isRestDay: true, name: '休息日', exercises: [] });
      }
    }
    schedule.push({ weekNumber: w, days: allDays });
  }
  return schedule;
};

export const templatePlans: TrainingPlan[] = [
  {
    id: 'template-001',
    name: '增肌基础计划',
    goal: 'muscle_gain',
    frequencyPerWeek: 4,
    durationWeeks: 8,
    createdAt: new Date().toISOString(),
    isTemplate: true,
    schedule: generateSchedule('template-001', 4, 8, [
      [{ exId: 'ex-018', sets: 4, reps: 8, rest: 120 }, { exId: 'ex-022', sets: 3, reps: 12, rest: 90 }, { exId: 'ex-021', sets: 3, reps: 12, rest: 90 }, { exId: 'ex-023', sets: 3, reps: 15, rest: 60 }],
      [{ exId: 'ex-001', sets: 4, reps: 8, rest: 120 }, { exId: 'ex-012', sets: 4, reps: 10, rest: 90 }, { exId: 'ex-011', sets: 3, reps: 12, rest: 60 }, { exId: 'ex-014', sets: 3, reps: 12, rest: 60 }],
      [{ exId: 'ex-007', sets: 4, reps: 8, rest: 120 }, { exId: 'ex-008', sets: 4, reps: 10, rest: 90 }, { exId: 'ex-009', sets: 3, reps: 12, rest: 90 }, { exId: 'ex-017', sets: 3, reps: 12, rest: 60 }],
      [{ exId: 'ex-003', sets: 4, reps: 10, rest: 90 }, { exId: 'ex-002', sets: 3, reps: 12, rest: 60 }, { exId: 'ex-015', sets: 3, reps: 12, rest: 60 }, { exId: 'ex-024', sets: 3, reps: 60, rest: 60 }],
    ]),
  },
  {
    id: 'template-002',
    name: '力量提升 5×5',
    goal: 'strength',
    frequencyPerWeek: 3,
    durationWeeks: 12,
    createdAt: new Date().toISOString(),
    isTemplate: true,
    schedule: generateSchedule('template-002', 3, 12, [
      [{ exId: 'ex-018', sets: 5, reps: 5, rest: 180 }, { exId: 'ex-001', sets: 5, reps: 5, rest: 180 }, { exId: 'ex-006', sets: 3, reps: 8, rest: 120 }],
      [{ exId: 'ex-019', sets: 5, reps: 5, rest: 180 }, { exId: 'ex-012', sets: 5, reps: 5, rest: 180 }, { exId: 'ex-007', sets: 5, reps: 5, rest: 180 }],
      [{ exId: 'ex-018', sets: 5, reps: 5, rest: 180 }, { exId: 'ex-001', sets: 5, reps: 5, rest: 180 }, { exId: 'ex-016', sets: 3, reps: 10, rest: 90 }],
    ]),
  },
  {
    id: 'template-003',
    name: '减脂塑形计划',
    goal: 'fat_loss',
    frequencyPerWeek: 5,
    durationWeeks: 6,
    createdAt: new Date().toISOString(),
    isTemplate: true,
    schedule: generateSchedule('template-003', 5, 6, [
      [{ exId: 'ex-027', sets: 1, reps: 30, rest: 0 }, { exId: 'ex-001', sets: 4, reps: 12, rest: 60 }, { exId: 'ex-002', sets: 3, reps: 15, rest: 45 }],
      [{ exId: 'ex-018', sets: 4, reps: 12, rest: 60 }, { exId: 'ex-007', sets: 4, reps: 12, rest: 60 }, { exId: 'ex-011', sets: 3, reps: 15, rest: 45 }],
      [{ exId: 'ex-028', sets: 1, reps: 30, rest: 0 }, { exId: 'ex-005', sets: 3, reps: 15, rest: 45 }, { exId: 'ex-025', sets: 3, reps: 20, rest: 30 }],
      [{ exId: 'ex-003', sets: 4, reps: 12, rest: 60 }, { exId: 'ex-014', sets: 3, reps: 15, rest: 45 }, { exId: 'ex-015', sets: 3, reps: 15, rest: 45 }],
      [{ exId: 'ex-029', sets: 1, reps: 20, rest: 0 }, { exId: 'ex-024', sets: 3, reps: 45, rest: 30 }, { exId: 'ex-026', sets: 3, reps: 20, rest: 30 }],
    ]),
  },
  {
    id: 'template-004',
    name: '上肢力量专项',
    goal: 'strength',
    frequencyPerWeek: 4,
    durationWeeks: 8,
    createdAt: new Date().toISOString(),
    isTemplate: true,
    schedule: generateSchedule('template-004', 4, 8, [
      [{ exId: 'ex-001', sets: 5, reps: 5, rest: 180 }, { exId: 'ex-003', sets: 4, reps: 8, rest: 120 }, { exId: 'ex-002', sets: 3, reps: 12, rest: 90 }],
      [{ exId: 'ex-007', sets: 5, reps: 5, rest: 180 }, { exId: 'ex-008', sets: 4, reps: 8, rest: 120 }, { exId: 'ex-010', sets: 3, reps: 15, rest: 60 }],
      [{ exId: 'ex-012', sets: 5, reps: 5, rest: 180 }, { exId: 'ex-011', sets: 4, reps: 10, rest: 90 }, { exId: 'ex-013', sets: 3, reps: 15, rest: 60 }],
      [{ exId: 'ex-016', sets: 4, reps: 8, rest: 90 }, { exId: 'ex-014', sets: 4, reps: 10, rest: 60 }, { exId: 'ex-015', sets: 4, reps: 10, rest: 60 }],
    ]),
  },
  {
    id: 'template-005',
    name: '下肢力量专项',
    goal: 'strength',
    frequencyPerWeek: 3,
    durationWeeks: 8,
    createdAt: new Date().toISOString(),
    isTemplate: true,
    schedule: generateSchedule('template-005', 3, 8, [
      [{ exId: 'ex-018', sets: 5, reps: 5, rest: 180 }, { exId: 'ex-022', sets: 4, reps: 10, rest: 90 }, { exId: 'ex-023', sets: 4, reps: 15, rest: 60 }],
      [{ exId: 'ex-019', sets: 5, reps: 5, rest: 180 }, { exId: 'ex-021', sets: 4, reps: 12, rest: 90 }, { exId: 'ex-023', sets: 4, reps: 15, rest: 60 }],
      [{ exId: 'ex-020', sets: 4, reps: 12, rest: 90 }, { exId: 'ex-022', sets: 4, reps: 12, rest: 90 }, { exId: 'ex-021', sets: 4, reps: 12, rest: 90 }],
    ]),
  },
];

export const initialRecipes: Recipe[] = [
  {
    id: 'recipe-001',
    name: '鸡胸肉藜麦沙拉',
    category: 'main',
    prepTimeMinutes: 25,
    difficulty: 'easy',
    portions: 1,
    ingredients: [
      { foodName: '鸡胸肉', amount: 150, unit: 'g', calories: 165, protein: 31, carbs: 0, fat: 3.6 },
      { foodName: '藜麦（熟）', amount: 100, unit: 'g', calories: 120, protein: 4.4, carbs: 21, fat: 1.9 },
      { foodName: '混合生菜', amount: 50, unit: 'g', calories: 15, protein: 1, carbs: 3, fat: 0 },
      { foodName: '橄榄油', amount: 5, unit: 'ml', calories: 40, protein: 0, carbs: 0, fat: 4.5 },
    ],
    steps: ['鸡胸肉用盐和黑胡椒腌制10分钟', '平底锅煎鸡胸肉，每面5-6分钟至熟透', '藜麦提前煮熟备用', '混合生菜铺底，放上切片鸡胸肉和藜麦', '淋上橄榄油和少许柠檬汁拌匀'],
    nutritionPerPortion: { calories: 340, protein: 36.4, carbs: 24, fat: 10 },
  },
  {
    id: 'recipe-002',
    name: '高蛋白燕麦碗',
    category: 'breakfast',
    prepTimeMinutes: 10,
    difficulty: 'easy',
    portions: 1,
    ingredients: [
      { foodName: '燕麦片', amount: 60, unit: 'g', calories: 227, protein: 8, carbs: 41, fat: 4 },
      { foodName: '牛奶', amount: 200, unit: 'ml', calories: 120, protein: 8, carbs: 12, fat: 4 },
      { foodName: '蛋白粉', amount: 30, unit: 'g', calories: 120, protein: 24, carbs: 2, fat: 1 },
      { foodName: '蓝莓', amount: 30, unit: 'g', calories: 17, protein: 0.2, carbs: 4.3, fat: 0.1 },
    ],
    steps: ['燕麦片和牛奶混合', '微波炉加热2分钟', '稍凉后加入蛋白粉搅拌均匀', '撒上蓝莓即可享用'],
    nutritionPerPortion: { calories: 484, protein: 40.2, carbs: 59.3, fat: 9.1 },
  },
  {
    id: 'recipe-003',
    name: '三文鱼牛油果拌饭',
    category: 'main',
    prepTimeMinutes: 20,
    difficulty: 'medium',
    portions: 1,
    ingredients: [
      { foodName: '三文鱼', amount: 120, unit: 'g', calories: 208, protein: 20, carbs: 0, fat: 13 },
      { foodName: '牛油果', amount: 80, unit: 'g', calories: 128, protein: 1.5, carbs: 7, fat: 12 },
      { foodName: '糙米饭（熟）', amount: 150, unit: 'g', calories: 165, protein: 3.5, carbs: 35, fat: 1.2 },
      { foodName: '海苔碎', amount: 5, unit: 'g', calories: 15, protein: 1, carbs: 1, fat: 0.5 },
    ],
    steps: ['三文鱼切块，少许盐腌制', '平底锅煎三文鱼至两面金黄', '牛油果切片', '糙米饭铺底，放上三文鱼和牛油果', '撒上海苔碎和少许酱油'],
    nutritionPerPortion: { calories: 516, protein: 26, carbs: 43, fat: 26.7 },
  },
  {
    id: 'recipe-004',
    name: '蛋白香蕉奶昔',
    category: 'drink',
    prepTimeMinutes: 5,
    difficulty: 'easy',
    portions: 1,
    ingredients: [
      { foodName: '香蕉', amount: 100, unit: 'g', calories: 89, protein: 1.1, carbs: 23, fat: 0.3 },
      { foodName: '蛋白粉', amount: 30, unit: 'g', calories: 120, protein: 24, carbs: 2, fat: 1 },
      { foodName: '牛奶', amount: 250, unit: 'ml', calories: 150, protein: 10, carbs: 15, fat: 5 },
      { foodName: '花生酱', amount: 15, unit: 'g', calories: 94, protein: 3.5, carbs: 3.2, fat: 8 },
    ],
    steps: ['香蕉切段', '所有材料放入搅拌机', '高速搅拌30秒至顺滑', '倒入杯中即可饮用'],
    nutritionPerPortion: { calories: 453, protein: 38.6, carbs: 43.2, fat: 14.3 },
  },
  {
    id: 'recipe-005',
    name: '牛肉西兰花',
    category: 'main',
    prepTimeMinutes: 20,
    difficulty: 'easy',
    portions: 1,
    ingredients: [
      { foodName: '牛里脊', amount: 150, unit: 'g', calories: 180, protein: 26, carbs: 0, fat: 8 },
      { foodName: '西兰花', amount: 150, unit: 'g', calories: 51, protein: 4.3, carbs: 10, fat: 0.6 },
      { foodName: '糙米饭（熟）', amount: 100, unit: 'g', calories: 110, protein: 2.3, carbs: 23, fat: 0.8 },
      { foodName: '橄榄油', amount: 5, unit: 'ml', calories: 40, protein: 0, carbs: 0, fat: 4.5 },
    ],
    steps: ['牛肉切薄片，用生抽和淀粉腌制', '西兰花切小朵焯水', '热锅下油爆炒牛肉至变色', '加入西兰花翻炒均匀', '配糙米饭食用'],
    nutritionPerPortion: { calories: 381, protein: 32.6, carbs: 33, fat: 13.9 },
  },
];

export const foodDatabase: { name: string; nutritionPer100g: NutritionInfo }[] = [
  { name: '鸡胸肉（生）', nutritionPer100g: { calories: 110, protein: 23, carbs: 0, fat: 1.2 } },
  { name: '鸡蛋（全蛋）', nutritionPer100g: { calories: 143, protein: 12.6, carbs: 0.7, fat: 9.5 } },
  { name: '鸡蛋白', nutritionPer100g: { calories: 52, protein: 11, carbs: 0.7, fat: 0.2 } },
  { name: '牛肉（瘦）', nutritionPer100g: { calories: 120, protein: 22, carbs: 0, fat: 3 } },
  { name: '猪里脊', nutritionPer100g: { calories: 143, protein: 20, carbs: 0, fat: 6.5 } },
  { name: '三文鱼', nutritionPer100g: { calories: 208, protein: 20, carbs: 0, fat: 13 } },
  { name: '金枪鱼（罐头）', nutritionPer100g: { calories: 116, protein: 26, carbs: 0, fat: 1 } },
  { name: '虾仁', nutritionPer100g: { calories: 85, protein: 20, carbs: 0, fat: 0.5 } },
  { name: '牛奶（全脂）', nutritionPer100g: { calories: 60, protein: 3.2, carbs: 4.8, fat: 3.3 } },
  { name: '希腊酸奶（无糖）', nutritionPer100g: { calories: 59, protein: 10, carbs: 3.6, fat: 0.4 } },
  { name: '燕麦片', nutritionPer100g: { calories: 379, protein: 13, carbs: 68, fat: 6.5 } },
  { name: '糙米饭（熟）', nutritionPer100g: { calories: 110, protein: 2.3, carbs: 23, fat: 0.8 } },
  { name: '白米饭（熟）', nutritionPer100g: { calories: 130, protein: 2.7, carbs: 28, fat: 0.3 } },
  { name: '红薯（熟）', nutritionPer100g: { calories: 86, protein: 1.6, carbs: 20, fat: 0.1 } },
  { name: '全麦面包', nutritionPer100g: { calories: 247, protein: 13, carbs: 41, fat: 3.4 } },
  { name: '藜麦（熟）', nutritionPer100g: { calories: 120, protein: 4.4, carbs: 21, fat: 1.9 } },
  { name: '意大利面（熟）', nutritionPer100g: { calories: 158, protein: 5.8, carbs: 31, fat: 0.9 } },
  { name: '香蕉', nutritionPer100g: { calories: 89, protein: 1.1, carbs: 23, fat: 0.3 } },
  { name: '苹果', nutritionPer100g: { calories: 52, protein: 0.3, carbs: 14, fat: 0.2 } },
  { name: '蓝莓', nutritionPer100g: { calories: 57, protein: 0.7, carbs: 14, fat: 0.3 } },
  { name: '牛油果', nutritionPer100g: { calories: 160, protein: 2, carbs: 8.5, fat: 15 } },
  { name: '西兰花', nutritionPer100g: { calories: 34, protein: 2.8, carbs: 7, fat: 0.4 } },
  { name: '菠菜', nutritionPer100g: { calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4 } },
  { name: '胡萝卜', nutritionPer100g: { calories: 41, protein: 0.9, carbs: 10, fat: 0.2 } },
  { name: '西红柿', nutritionPer100g: { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2 } },
  { name: '混合生菜', nutritionPer100g: { calories: 15, protein: 1, carbs: 3, fat: 0 } },
  { name: '杏仁', nutritionPer100g: { calories: 579, protein: 21, carbs: 22, fat: 50 } },
  { name: '花生酱', nutritionPer100g: { calories: 627, protein: 24, carbs: 20, fat: 50 } },
  { name: '橄榄油', nutritionPer100g: { calories: 884, protein: 0, carbs: 0, fat: 100 } },
  { name: '蛋白粉（乳清）', nutritionPer100g: { calories: 400, protein: 80, carbs: 6.7, fat: 3.3 } },
  { name: '豆腐', nutritionPer100g: { calories: 76, protein: 8, carbs: 1.9, fat: 4.8 } },
  { name: '黑豆（熟）', nutritionPer100g: { calories: 132, protein: 8.9, carbs: 24, fat: 0.5 } },
  { name: '鹰嘴豆（熟）', nutritionPer100g: { calories: 164, protein: 8.9, carbs: 27, fat: 2.6 } },
  { name: '土豆（熟）', nutritionPer100g: { calories: 87, protein: 1.9, carbs: 20, fat: 0.1 } },
  { name: '玉米', nutritionPer100g: { calories: 86, protein: 3.2, carbs: 19, fat: 1.2 } },
  { name: '蛋白棒', nutritionPer100g: { calories: 350, protein: 30, carbs: 40, fat: 8 } },
  { name: '橙汁', nutritionPer100g: { calories: 45, protein: 0.7, carbs: 10, fat: 0.2 } },
  { name: '蜂蜜', nutritionPer100g: { calories: 304, protein: 0.3, carbs: 82, fat: 0 } },
  { name: '奶酪（切达）', nutritionPer100g: { calories: 402, protein: 25, carbs: 1.3, fat: 33 } },
  { name: '吞拿鱼沙拉', nutritionPer100g: { calories: 130, protein: 15, carbs: 5, fat: 5 } },
  { name: '蛋白煎饼', nutritionPer100g: { calories: 180, protein: 15, carbs: 22, fat: 3 } },
  { name: '牛肉汉堡排', nutritionPer100g: { calories: 250, protein: 20, carbs: 5, fat: 17 } },
  { name: '鸡胸肉丸', nutritionPer100g: { calories: 140, protein: 22, carbs: 4, fat: 3.5 } },
  { name: '巧克力牛奶', nutritionPer100g: { calories: 83, protein: 3.2, carbs: 10, fat: 3.4 } },
  { name: '能量棒', nutritionPer100g: { calories: 380, protein: 12, carbs: 60, fat: 10 } },
  { name: '三文鱼沙拉', nutritionPer100g: { calories: 150, protein: 14, carbs: 3, fat: 9 } },
  { name: '烤鸡腿（去皮）', nutritionPer100g: { calories: 165, protein: 25, carbs: 0, fat: 7 } },
  { name: '牛肉干', nutritionPer100g: { calories: 410, protein: 33, carbs: 11, fat: 25 } },
  { name: '金枪鱼三明治', nutritionPer100g: { calories: 210, protein: 15, carbs: 25, fat: 5 } },
  { name: '蔬菜蛋饼', nutritionPer100g: { calories: 140, protein: 10, carbs: 5, fat: 9 } },
];
