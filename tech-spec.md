# FitFlow 技术规格文档

## 依赖清单

### 核心依赖
| 包名 | 版本 | 用途 |
|------|------|------|
| react | ^19.0.0 | UI 框架 |
| react-dom | ^19.0.0 | DOM 渲染 |
| react-router-dom | ^7.0.0 | 路由管理（HashRouter） |
| framer-motion | ^12.0.0 | 动画、页面转场、手势交互 |
| recharts | ^2.15.0 | 图表（身体数据趋势） |
| lucide-react | ^0.460.0 | 图标库 |
| tailwindcss | ^4.0.0 | 样式方案 |
| @tailwindcss/vite | ^4.0.0 | Tailwind Vite 集成 |
| typescript | ^5.6.0 | 类型系统 |
| vite | ^6.0.0 | 构建工具 |
| @vitejs/plugin-react | ^4.3.0 | React Vite 插件 |

### Dev 依赖
| 包名 | 版本 | 用途 |
|------|------|------|
| @types/react | ^19.0.0 | React 类型定义 |
| @types/react-dom | ^19.0.0 | ReactDOM 类型定义 |
| vite-plugin-pwa | ^0.21.0 | PWA 配置 |

---

## 组件清单

### shadcn/ui 组件
本项目为纯移动端 PWA，UI 风格为深色科技风，与 shadcn 默认样式差异较大。部分基础组件使用 shadcn 并深度定制主题，其余自定义。

| 组件 | 来源 | 说明 |
|------|------|------|
| Input | shadcn/ui | 基础输入框，需深度定制颜色 |
| Textarea | shadcn/ui | 多行文本，用于步骤描述和备注 |
| Slider | shadcn/ui | 设置页宏量营养素比例滑块 |
| Checkbox | shadcn/ui | 训练组完成状态、食材勾选 |
| Accordion | shadcn/ui | 计划详情页周面板折叠 |
| Dialog | shadcn/ui | 可作为 Modal 基础 |
| Label | shadcn/ui | 表单标签 |

### 自定义公共组件

| 组件 | 路径 | 复杂度 |
|------|------|--------|
| BottomNav | `src/components/layout/BottomNav.tsx` | Medium |
| PageLayout | `src/components/layout/PageLayout.tsx` | Low |
| DataCard | `src/components/ui/DataCard.tsx` | Low |
| Button | `src/components/ui/Button.tsx` | Low |
| BottomSheet | `src/components/ui/BottomSheet.tsx` | High |
| Modal | `src/components/ui/Modal.tsx` | Medium |
| Toast | `src/components/ui/Toast.tsx` | Medium |
| ProgressRing | `src/components/ui/ProgressRing.tsx` | Medium |
| DatePicker | `src/components/ui/DatePicker.tsx` | Medium |
| ListItem | `src/components/ui/ListItem.tsx` | Medium |
| Badge | `src/components/ui/Badge.tsx` | Low |
| EmptyState | `src/components/ui/EmptyState.tsx` | Low |
| Skeleton | `src/components/ui/Skeleton.tsx` | Low |
| Confetti | `src/components/ui/Confetti.tsx` | Medium |

---

## 动画实现方案

| 动画 | 库/方案 | 实现方式 | 复杂度 |
|------|---------|---------|--------|
| 页面转场 | Framer Motion | AnimatePresence + motion.div，x 轴位移 | Medium |
| Tab 切换 | CSS | 直接替换，无动画 | Low |
| 底部浮层滑入 | Framer Motion | motion.div，y: "100%" → 0，spring 动画 | Medium |
| 浮层手势关闭 | Framer Motion | drag="y"，dragConstraints，onDragEnd 判断 | High |
| 导航选中上浮 | Framer Motion | motion.div，y: -2px，transition spring | Low |
| 点击涟漪 | 自定义 CSS + JS | 动态创建 span，scale 动画，300ms 后移除 | Medium |
| Toast 滑入滑出 | Framer Motion | motion.div，y 轴 + opacity，自动延迟关闭 | Medium |
| 折叠面板 | Framer Motion | AnimatePresence + motion.div，height auto | Medium |
| 进度环填充 | CSS + SVG | stroke-dasharray/dashoffset 过渡动画 | Medium |
| 训练完成庆祝 | Framer Motion | 粒子系统，Confetti 组件 | High |
| 列表项滑入 | Framer Motion | staggerChildren + motion.div | Low |
| 图片视差 | Framer Motion | useScroll + useTransform，y 轴偏移 | Medium |
| 复选框填充 | CSS | scale + background-color 过渡 | Low |
| 骨架屏 shimmer | CSS | linear-gradient background-position 动画 | Low |
| 按钮按压 | CSS | active:scale-[0.97] transition | Low |
| 数字输入高亮 | CSS | focus:border/box-shadow 过渡 | Low |

---

## 状态与逻辑规划

### 状态管理方案

使用 React Context + useReducer 管理全局状态。数据持久化通过 localStorage 实现，在 App 初始化时加载，在 reducer 中每次变更后自动同步保存。

### 数据流

```
用户操作 → 调用 useAppState 返回的 dispatch → reducer 处理 → 新状态 → Context 广播 → 组件重渲染 → localStorage 同步
```

### Context 结构

```
AppContext
├── state: AppState
│   ├── workoutPlans: TrainingPlan[]
│   ├── workoutLogs: WorkoutLog[]
│   ├── exercises: Exercise[]
│   ├── dietEntries: DietEntry[]
│   ├── recipes: Recipe[]
│   ├── bodyRecords: BodyRecord[]
│   ├── settings: UserSettings
│   └── isHydrated: boolean
└── dispatch: React.Dispatch<AppAction>
```

### Reducer 设计

采用单一 root reducer，按模块分函数处理：
- `workoutReducer(state, action)` — 训练计划和记录
- `dietReducer(state, action)` — 饮食和食谱
- `bodyReducer(state, action)` — 身体数据
- `settingsReducer(state, action)` — 用户设置

### 本地存储策略

- Key: `fitflow_data`
- Value: 整个 AppState 的 JSON 序列化
- 加载时机：App 组件 mount 时（useEffect）
- 保存时机：reducer 每次返回新 state 后（useEffect + deep compare）
- 首次使用：无数据时注入 seedData

### Hook 设计

| Hook | 职责 |
|------|------|
| useAppState | 读取 state 和 dispatch |
| useTraining | 筛选/计算训练相关派生数据 |
| useDiet | 按日期聚合饮食数据，计算营养素 |
| useBodyStats | 图表数据格式化，趋势计算 |
| useSettings | 设置读写，营养素比例校验 |
| useToast | Toast 入队/出队管理 |
| useLocalStorage | 底层 localStorage 读写封装 |

### 离线支持

- Service Worker 通过 vite-plugin-pwa 自动生成
- 策略：Cache-first 静态资源，Network-first API（本项目无后端，全部 local）
- 数据完全存储在 localStorage，天然离线可用
