<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

interface MediaType {
  id: string;
  name: string;
  properties: {
    attenuation: string;
    noiseImmunity: string;
  };
}

interface SignalPropagationAnimationProps {
  media: MediaType[];
}

const props = defineProps<SignalPropagationAnimationProps>();

// 衰减系数映射
const attenuationMap: Record<string, number> = {
  '极高': 0.999,
  '低': 0.995,
  '中等': 0.99,
  '高': 0.98
};

// 噪声系数映射
const noiseMap: Record<string, number> = {
  '极高': 0.05,
  '高': 0.1,
  '中等': 0.2,
  '低': 0.4
};

// Canvas 元素引用
const canvasRefs = ref<(HTMLCanvasElement | null)[]>([]);

// 动画帧 ID
let animationIds: number[] = [];

// 绘制单个信号动画
const drawSignal = (canvas: HTMLCanvasElement, media: MediaType, time: number) => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = canvas.width;
  const height = canvas.height;

  // 清空画布
  ctx.clearRect(0, 0, width, height);

  // 获取介质属性对应的系数
  const attenuation = attenuationMap[media.properties.attenuation];
  const noise = noiseMap[media.properties.noiseImmunity];

  // 设置样式
  ctx.strokeStyle = '#4CAF50';
  ctx.lineWidth = 2;
  ctx.beginPath();

  // 绘制波形
  for (let x = 0; x < width; x++) {
    // 基础正弦波
    const baseAmplitude = height * 0.3;
    const frequency = 0.02;
    const phase = time * 0.02 + x * frequency;

    // 计算衰减效果（随距离增加）
    const distanceFactor = x / width;
    const currentAttenuation = Math.pow(attenuation, distanceFactor * 100);
    const amplitude = baseAmplitude * currentAttenuation;

    // 计算噪声
    const noiseValue = (Math.random() - 0.5) * noise * amplitude;

    // 计算 Y 坐标
    const y = height / 2 + Math.sin(phase) * amplitude + noiseValue;

    if (x === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }

  ctx.stroke();

  // 绘制基线
  ctx.strokeStyle = '#999';
  ctx.lineWidth = 1;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.stroke();
  ctx.setLineDash([]);
};

// 启动动画
const startAnimation = () => {
  let time = 0;

  const animate = () => {
    props.media.forEach((media, index) => {
      const canvas = canvasRefs.value[index];
      if (canvas) {
        drawSignal(canvas, media, time);
      }
    });

    time++;
    animationIds.push(requestAnimationFrame(animate));
  };

  animate();
};

// 清理动画
const cleanupAnimation = () => {
  animationIds.forEach(id => cancelAnimationFrame(id));
  animationIds = [];
};

onMounted(() => {
  startAnimation();
});

onUnmounted(() => {
  cleanupAnimation();
});
</script>

<template>
  <div class="signal-propagation-animation">
    <div
      v-for="(medium, index) in media"
      :key="medium.id"
      :data-index="index"
      class="animation-track"
    >
      <div class="track-header">
        <h4>{{ medium.name }}</h4>
        <div class="properties">
          <span class="property">衰减: {{ medium.properties.attenuation }}</span>
          <span class="property">抗噪性: {{ medium.properties.noiseImmunity }}</span>
        </div>
      </div>
      <canvas
        ref="el => canvasRefs[index] = el"
        width="800"
        height="200"
        class="animation-canvas"
      ></canvas>
    </div>
  </div>
</template>

<style scoped>
.signal-propagation-animation {
  width: 100%;
}

.animation-track {
  margin-bottom: 30px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 15px;
  background: #fafafa;
}

.track-header {
  margin-bottom: 10px;
}

.track-header h4 {
  margin: 0 0 8px 0;
  font-size: 1.1rem;
  color: #333;
}

.properties {
  display: flex;
  gap: 20px;
}

.property {
  font-size: 0.9rem;
  color: #666;
}

.animation-canvas {
  width: 100%;
  height: 200px;
  background: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

@media (max-width: 768px) {
  .animation-canvas {
    width: 100%;
    height: 150px;
  }

  .properties {
    flex-direction: column;
    gap: 5px;
  }
}
</style>
