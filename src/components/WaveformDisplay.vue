<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import type { WaveformPoint } from '../utils/encodingMethods';

const props = defineProps<{
  points: WaveformPoint[];
  playing: boolean;
  speed: number;
}>();

const canvas = ref<HTMLCanvasElement | null>(null);
const animationFrame = ref<number | null>(null);
const currentPosition = ref(0);

// 绘制波形
const drawWaveform = () => {
  if (!canvas.value) return;

  const ctx = canvas.value.getContext('2d');
  if (!ctx) return;

  // 清空画布
  ctx.clearRect(0, 0, canvas.value.width, canvas.value.height);

  // 设置画布尺寸
  const canvasWidth = canvas.value.width;
  const canvasHeight = canvas.value.height;

  // 计算缩放比例
  const maxX = Math.max(...props.points.map(p => p.x)) + 20;
  const scaleX = canvasWidth / maxX;

  // 绘制网格
  drawGrid(ctx, canvasWidth, canvasHeight);

  // 绘制坐标轴
  ctx.beginPath();
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
  ctx.lineWidth = 1;
  ctx.moveTo(0, canvasHeight / 2);
  ctx.lineTo(canvasWidth, canvasHeight / 2);
  ctx.stroke();

  // 绘制波形
  if (props.points.length > 0) {
    // 绘制波形阴影
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(52, 152, 219, 0.7)';
    ctx.lineWidth = 3;

    // 计算第一个点的位置
    const firstPoint = props.points[0];
    const startX = firstPoint.x * scaleX;
    const startY = canvasHeight / 2 - (firstPoint.y * canvasHeight / 4);

    ctx.moveTo(startX, startY);

    // 绘制剩余的点
    for (let i = 1; i < props.points.length; i++) {
      const point = props.points[i];
      const x = point.x * scaleX;
      const y = canvasHeight / 2 - (point.y * canvasHeight / 4);

      ctx.lineTo(x, y);
    }

    // 绘制阴影
    ctx.shadowColor = 'rgba(52, 152, 219, 0.3)';
    ctx.shadowBlur = 5;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 2;
    ctx.stroke();

    // 重置阴影
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // 绘制主波形线
    ctx.beginPath();
    ctx.strokeStyle = 'var(--primary-color)';
    ctx.lineWidth = 2;

    ctx.moveTo(startX, startY);

    for (let i = 1; i < props.points.length; i++) {
      const point = props.points[i];
      const x = point.x * scaleX;
      const y = canvasHeight / 2 - (point.y * canvasHeight / 4);

      ctx.lineTo(x, y);
    }

    ctx.stroke();

    // 绘制比特标记
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'center';

    for (let i = 0; i < props.points.length; i++) {
      const point = props.points[i];
      if (point.bit !== undefined) {
        const x = point.x * scaleX;
        const y = canvasHeight - 15;

        // 绘制背景
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        const textWidth = ctx.measureText(point.bit).width;
        ctx.fillRect(x - textWidth / 2 - 4, y - 10, textWidth + 8, 16);

        // 绘制文本
        ctx.fillStyle = point.bit === '1' ? 'var(--primary-color)' : 'var(--secondary-color)';
        ctx.fillText(point.bit, x, y);
      }
    }

    // 绘制跳变点
    for (let i = 0; i < props.points.length; i++) {
      const point = props.points[i];
      if (point.transition) {
        const x = point.x * scaleX;
        const y = canvasHeight / 2;

        // 绘制外圆
        ctx.beginPath();
        ctx.fillStyle = 'rgba(231, 76, 60, 0.2)';
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();

        // 绘制内圆
        ctx.beginPath();
        ctx.fillStyle = 'var(--accent-color)';
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 如果正在播放，绘制当前位置指示器
    if (props.playing && currentPosition.value > 0) {
      ctx.beginPath();
      ctx.strokeStyle = 'var(--accent-color)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 3]);
      ctx.moveTo(currentPosition.value, 0);
      ctx.lineTo(currentPosition.value, canvasHeight);
      ctx.stroke();
      ctx.setLineDash([]);

      // 绘制指示器顶部圆点
      ctx.beginPath();
      ctx.fillStyle = 'var(--accent-color)';
      ctx.arc(currentPosition.value, 10, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
};

// 绘制网格
const drawGrid = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
  const gridSize = 20;

  ctx.beginPath();
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.05)';
  ctx.lineWidth = 1;

  // 绘制垂直线
  for (let x = 0; x <= width; x += gridSize) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
  }

  // 绘制水平线
  for (let y = 0; y <= height; y += gridSize) {
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }

  ctx.stroke();
};

// 动画函数
const animate = () => {
  if (!canvas.value || !props.playing) return;

  // 更新当前位置
  currentPosition.value += props.speed;

  // 如果到达终点，重置位置
  if (currentPosition.value > canvas.value.width) {
    currentPosition.value = 0;
  }

  // 重新绘制
  drawWaveform();

  // 请求下一帧
  animationFrame.value = requestAnimationFrame(animate);
};

// 监听播放状态变化
watch(() => props.playing, (newValue) => {
  if (newValue) {
    // 开始播放
    currentPosition.value = 0;
    animate();
  } else {
    // 停止播放
    if (animationFrame.value !== null) {
      cancelAnimationFrame(animationFrame.value);
      animationFrame.value = null;
    }
    // 重置位置
    currentPosition.value = 0;
    drawWaveform();
  }
});

// 监听点的变化
watch(() => props.points, () => {
  drawWaveform();
}, { deep: true });

// 组件挂载时初始化
onMounted(() => {
  if (canvas.value) {
    // 设置画布尺寸
    canvas.value.width = canvas.value.offsetWidth;
    canvas.value.height = canvas.value.offsetHeight;

    // 初始绘制
    drawWaveform();

    // 如果正在播放，开始动画
    if (props.playing) {
      animate();
    }
  }

  // 监听窗口大小变化
  window.addEventListener('resize', () => {
    if (canvas.value) {
      canvas.value.width = canvas.value.offsetWidth;
      canvas.value.height = canvas.value.offsetHeight;
      drawWaveform();
    }
  });
});
</script>

<template>
  <div class="waveform-container">
    <canvas ref="canvas" class="waveform-canvas"></canvas>
  </div>
</template>

<style scoped>
.waveform-container {
  width: 100%;
  height: 220px;
  margin: 20px 0;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  overflow: hidden;
  background-color: var(--light-color);
  box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.05);
  position: relative;
}

.waveform-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background:
    linear-gradient(to right, transparent 99%, rgba(0, 0, 0, 0.05) 100%),
    linear-gradient(to bottom, transparent 99%, rgba(0, 0, 0, 0.05) 100%);
  background-size: 20px 20px;
  pointer-events: none;
  z-index: 1;
}

.waveform-canvas {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
}
</style>
