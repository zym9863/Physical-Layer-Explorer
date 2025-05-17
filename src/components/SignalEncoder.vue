<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { encodingMethods } from '../utils/encodingMethods';
import WaveformDisplay from './WaveformDisplay.vue';

const binaryInput = ref('10101010');
const selectedEncodingId = ref(encodingMethods[0].id);
const isPlaying = ref(false);
const playbackSpeed = ref(2);

// 验证输入是否为有效的二进制字符串
const validateInput = (input: string) => {
  return /^[01]+$/.test(input);
};

// 处理输入变化
const handleInputChange = (event: Event) => {
  const input = (event.target as HTMLInputElement).value;
  if (validateInput(input) || input === '') {
    binaryInput.value = input;
  }
};

// 获取选中的编码方法
const selectedEncoding = computed(() => {
  return encodingMethods.find(method => method.id === selectedEncodingId.value) || encodingMethods[0];
});

// 生成波形点
const waveformPoints = computed(() => {
  if (!binaryInput.value) return [];
  return selectedEncoding.value.generateWaveform(binaryInput.value);
});

// 播放/暂停控制
const togglePlayback = () => {
  isPlaying.value = !isPlaying.value;
};

// 重置播放
const resetPlayback = () => {
  isPlaying.value = false;
  setTimeout(() => {
    isPlaying.value = true;
  }, 100);
};

// 当编码方法或输入改变时，重置播放
watch([selectedEncodingId, binaryInput], () => {
  if (isPlaying.value) {
    resetPlayback();
  }
});
</script>

<template>
  <div class="signal-encoder">
    <h2>信号编码/调制模拟器</h2>
    <p class="instruction">输入二进制码流，选择编码方式，查看对应的信号波形</p>

    <div class="encoder-controls">
      <div class="input-group">
        <label for="binary-input">二进制输入：</label>
        <input
          id="binary-input"
          type="text"
          :value="binaryInput"
          @input="handleInputChange"
          placeholder="输入0和1"
          maxlength="16"
        />
        <div class="input-hint">最多16位二进制数</div>
      </div>

      <div class="encoding-selection">
        <label>编码方式：</label>
        <div class="encoding-options">
          <div
            v-for="method in encodingMethods"
            :key="method.id"
            class="encoding-option"
            :class="{ active: selectedEncodingId === method.id }"
            @click="selectedEncodingId = method.id"
          >
            {{ method.name }}
          </div>
        </div>
      </div>
    </div>

    <div class="encoding-description">
      <h3>{{ selectedEncoding.name }}</h3>
      <p>{{ selectedEncoding.description }}</p>
    </div>

    <div class="waveform-section">
      <div class="waveform-header">
        <h3>波形图</h3>
        <div class="playback-controls">
          <button class="play-button" @click="togglePlayback">
            {{ isPlaying ? '暂停' : '播放' }}
          </button>
          <div class="speed-control">
            <label for="speed-slider">速度：</label>
            <input
              id="speed-slider"
              type="range"
              min="1"
              max="5"
              v-model="playbackSpeed"
            />
          </div>
        </div>
      </div>

      <WaveformDisplay
        :points="waveformPoints"
        :playing="isPlaying"
        :speed="playbackSpeed"
      />
    </div>

    <div class="encoding-steps">
      <h3>编码步骤说明</h3>
      <div class="steps-content">
        <p data-step="1">将二进制数据分解为单个比特</p>
        <p data-step="2">根据选定的编码规则，将每个比特转换为对应的信号电平</p>
        <p data-step="3">生成完整的波形图，展示信号如何随时间变化</p>
        <p data-step="4">在实际传输中，这些电平变化会被转换为物理信号（如电压、光强度等）</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.signal-encoder h2 {
  color: var(--primary-color);
  margin-bottom: 25px;
  position: relative;
  display: inline-block;
}

.signal-encoder h2::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 40px;
  height: 3px;
  background: linear-gradient(to right, var(--primary-color), var(--accent-color));
  border-radius: 3px;
}

.instruction {
  margin-bottom: 25px;
  color: var(--secondary-color);
  font-size: 1.05rem;
  background-color: var(--light-color);
  padding: 12px 15px;
  border-radius: var(--border-radius);
  border-left: 4px solid var(--accent-color);
}

.encoder-controls {
  display: flex;
  flex-direction: column;
  gap: 25px;
  margin-bottom: 35px;
  background-color: white;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-sm);
  padding: 20px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-group label {
  font-weight: 600;
  color: var(--secondary-color);
  font-size: 1.05rem;
}

.input-group input {
  padding: 12px 15px;
  border: 2px solid var(--border-color);
  border-radius: var(--border-radius);
  font-family: 'Courier New', monospace;
  font-size: 18px;
  letter-spacing: 3px;
  transition: all var(--transition-speed) ease;
  background-color: var(--light-color);
  color: black;
}

.input-group input:focus {
  border-color: var(--primary-color);
  outline: none;
  box-shadow: 0 0 0 3px rgba(var(--primary-color-rgb, 52, 152, 219), 0.2);
}

.input-hint {
  font-size: 0.85rem;
  color: var(--secondary-color);
  margin-top: 5px;
}

.encoding-selection {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.encoding-selection label {
  font-weight: 600;
  color: var(--secondary-color);
  font-size: 1.05rem;
}

.encoding-options {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.encoding-option {
  padding: 10px 18px;
  border: 2px solid var(--border-color);
  border-radius: var(--border-radius);
  cursor: pointer;
  transition: all var(--transition-speed) ease;
  font-weight: 500;
  background-color: var(--light-color);
}

.encoding-option:hover {
  border-color: var(--primary-color);
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}

.encoding-option.active {
  background-color: var(--primary-color);
  color: white;
  border-color: var(--primary-color);
  box-shadow: var(--shadow-sm);
}

.encoding-description {
  background-color: white;
  border-radius: var(--border-radius);
  padding: 20px;
  margin-bottom: 35px;
  box-shadow: var(--shadow-sm);
  border-left: 4px solid var(--accent-color);
}

.encoding-description h3 {
  color: var(--primary-color);
  margin-bottom: 15px;
  font-size: 1.2rem;
}

.encoding-description p {
  color: var(--text-color);
  line-height: 1.6;
}

.waveform-section {
  margin-bottom: 35px;
  background-color: white;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-sm);
  padding: 20px;
  overflow: hidden;
}

.waveform-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid var(--border-color);
}

.waveform-header h3 {
  color: var(--primary-color);
  margin: 0;
  font-size: 1.2rem;
}

.playback-controls {
  display: flex;
  align-items: center;
  gap: 20px;
}

.play-button {
  background-color: var(--primary-color);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: var(--border-radius);
  cursor: pointer;
  transition: all var(--transition-speed) ease;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
}

.play-button::before {
  content: '▶';
  font-size: 0.8rem;
}

.play-button:hover {
  background-color: var(--accent-color);
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}

.speed-control {
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: var(--light-color);
  padding: 8px 15px;
  border-radius: var(--border-radius);
}

.speed-control label {
  color: var(--secondary-color);
  font-weight: 500;
}

.speed-control input[type="range"] {
  -webkit-appearance: none;
  appearance: none;
  width: 120px;
  height: 6px;
  background: #ddd;
  border-radius: 3px;
  outline: none;
}

.speed-control input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  background: var(--primary-color);
  border-radius: 50%;
  cursor: pointer;
  transition: all var(--transition-speed) ease;
}

.speed-control input[type="range"]::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background: var(--primary-color);
  border-radius: 50%;
  cursor: pointer;
  border: none;
  transition: all var(--transition-speed) ease;
}

.speed-control input[type="range"]::-webkit-slider-thumb:hover {
  background: var(--accent-color);
  transform: scale(1.1);
}

.encoding-steps {
  background-color: white;
  border-radius: var(--border-radius);
  padding: 20px;
  box-shadow: var(--shadow-sm);
  border-top: 4px solid var(--primary-color);
}

.encoding-steps h3 {
  color: var(--primary-color);
  margin-bottom: 15px;
  font-size: 1.2rem;
}

.steps-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.steps-content p {
  position: relative;
  padding-left: 30px;
  color: var(--text-color);
  line-height: 1.6;
}

.steps-content p::before {
  content: attr(data-step);
  position: absolute;
  left: 0;
  top: 0;
  width: 22px;
  height: 22px;
  background-color: var(--primary-color);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: bold;
}
</style>
