# 物理层漫游指南 (Physical Layer Explorer)

[English](./README_EN.md) | 简体中文

一个基于 Vue 3 + TypeScript + Vite 的交互式物理层学习工具，帮助用户理解计算机网络物理层的基本概念。

## 功能特点

### 传输介质特性对比

- 支持多种传输介质的详细展示：
  - 双绞线
  - 同轴电缆
  - 光纤
  - 无线传输
- 提供每种介质的详细特性：
  - 带宽
  - 衰减
  - 抗噪性
  - 成本
  - 最大传输距离
  - 应用场景
- 支持任意两种介质的直观对比

### 信号编码/调制模拟器

- 支持多种编码方式的可视化：
  - 不归零编码 (NRZ)
  - 归零编码 (RZ)
  - 曼彻斯特编码
  - 差分曼彻斯特编码
  - 交替标记反转 (AMI)
- 提供动态波形图展示
- 可调节播放速度
- 详细的编码步骤说明

## 技术栈

- Vue 3
- TypeScript
- Vite
- Canvas API (用于波形图绘制)

## 开发指南

### 环境要求

- Node.js 16+
- npm 或 yarn

### 安装依赖

```bash
npm install
# 或
yarn
```

### 开发模式

```bash
npm run dev
# 或
yarn dev
```

### 构建生产版本

```bash
npm run build
# 或
yarn build
```

### 预览生产版本

```bash
npm run preview
# 或
yarn preview
```

## 项目结构

```
src/
├── components/         # 组件
│   ├── MediaCard.vue   # 传输介质卡片
│   ├── MediaComparison.vue # 传输介质对比
│   ├── NavBar.vue      # 导航栏
│   ├── SignalEncoder.vue # 信号编码模拟器
│   └── WaveformDisplay.vue # 波形图显示
├── utils/              # 工具函数
│   ├── mediaData.ts    # 传输介质数据
│   └── encodingMethods.ts # 编码方法
├── App.vue             # 应用入口组件
└── main.ts             # 应用入口文件
```

## 图片资源

应用需要以下图片资源，请确保它们存在于 `public/images/` 目录中：

1. `twisted-pair.svg` - 双绞线图片
2. `coaxial.svg` - 同轴电缆图片
3. `fiber-optic.svg` - 光纤图片
4. `wireless.svg` - 无线传输图片

## 许可证

MIT
