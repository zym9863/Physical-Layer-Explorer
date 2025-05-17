<script setup lang="ts">
import { ref, computed } from 'vue';
import { mediaTypes } from '../utils/mediaData';
import MediaCard from './MediaCard.vue';

const selectedMediaIds = ref<string[]>([]);

const toggleMediaSelection = (mediaId: string) => {
  if (selectedMediaIds.value.includes(mediaId)) {
    // 如果已经选中，则取消选中
    selectedMediaIds.value = selectedMediaIds.value.filter(id => id !== mediaId);
  } else {
    // 如果未选中，则添加到选中列表（最多选择2个）
    if (selectedMediaIds.value.length < 2) {
      selectedMediaIds.value.push(mediaId);
    } else {
      // 如果已经选择了2个，则替换第一个
      selectedMediaIds.value.shift();
      selectedMediaIds.value.push(mediaId);
    }
  }
};

const selectedMedia = computed(() => {
  return mediaTypes.filter(media => selectedMediaIds.value.includes(media.id));
});

const isComparisonMode = computed(() => {
  return selectedMedia.value.length === 2;
});
</script>

<template>
  <div class="media-comparison">
    <h2>传输介质特性对比</h2>
    <p class="instruction">选择一种或两种传输介质进行对比（最多可选择两种）</p>

    <div class="media-grid" v-if="!isComparisonMode">
      <MediaCard
        v-for="media in mediaTypes"
        :key="media.id"
        :media="media"
        :selected="selectedMediaIds.includes(media.id)"
        @select="toggleMediaSelection(media.id)"
      />
    </div>

    <div class="comparison-view" v-if="isComparisonMode">
      <div class="comparison-header">
        <h3>对比视图</h3>
        <button class="back-button" @click="selectedMediaIds = []">返回列表</button>
      </div>

      <div class="comparison-grid">
        <div class="comparison-item" v-for="media in selectedMedia" :key="media.id">
          <MediaCard
            :media="media"
            :selected="true"
            @select="() => {}"
          />
        </div>
      </div>

      <div class="comparison-table">
        <h3>参数对比</h3>
        <table>
          <thead>
            <tr>
              <th>参数</th>
              <th v-for="media in selectedMedia" :key="media.id">{{ media.name }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>带宽</td>
              <td v-for="media in selectedMedia" :key="media.id">{{ media.properties.bandwidth }}</td>
            </tr>
            <tr>
              <td>衰减</td>
              <td v-for="media in selectedMedia" :key="media.id">{{ media.properties.attenuation }}</td>
            </tr>
            <tr>
              <td>抗噪性</td>
              <td v-for="media in selectedMedia" :key="media.id">{{ media.properties.noiseImmunity }}</td>
            </tr>
            <tr>
              <td>成本</td>
              <td v-for="media in selectedMedia" :key="media.id">{{ media.properties.cost }}</td>
            </tr>
            <tr>
              <td>最大距离</td>
              <td v-for="media in selectedMedia" :key="media.id">{{ media.properties.maxDistance }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="signal-animation">
        <h3>信号传播动画</h3>
        <div class="animation-container">
          <div class="animation-placeholder">
            <p>信号传播动画将在这里展示</p>
            <p class="note">（动画功能将在后续版本中实现）</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.media-comparison h2 {
  color: var(--primary-color);
  margin-bottom: 25px;
  position: relative;
  display: inline-block;
}

.media-comparison h2::after {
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

.media-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 25px;
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.comparison-view {
  margin-top: 25px;
  animation: fadeIn 0.5s ease;
}

.comparison-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 1px solid var(--border-color);
}

.comparison-header h3 {
  color: var(--primary-color);
  font-size: 1.3rem;
  margin: 0;
}

.back-button {
  background-color: var(--secondary-color);
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: var(--border-radius);
  cursor: pointer;
  transition: all var(--transition-speed) ease;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
}

.back-button::before {
  content: '←';
  font-size: 1.1rem;
}

.back-button:hover {
  background-color: var(--primary-color);
  transform: translateX(-3px);
}

.comparison-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 25px;
  margin-bottom: 35px;
}

.comparison-table {
  margin-bottom: 35px;
  background-color: white;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-sm);
  padding: 20px;
  overflow: hidden;
}

.comparison-table h3 {
  color: var(--secondary-color);
  margin-bottom: 20px;
  position: relative;
  display: inline-block;
}

.comparison-table h3::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 30px;
  height: 2px;
  background-color: var(--accent-color);
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
}

th, td {
  padding: 14px 18px;
  text-align: left;
  border-bottom: 1px solid var(--border-color);
}

th {
  background-color: var(--light-color);
  color: var(--secondary-color);
  font-weight: 600;
}

th:first-child, td:first-child {
  font-weight: 600;
  color: var(--secondary-color);
}

tr:last-child td {
  border-bottom: none;
}

tr:hover {
  background-color: rgba(var(--primary-color-rgb, 52, 152, 219), 0.05);
}

.signal-animation {
  margin-top: 35px;
  background-color: white;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-sm);
  padding: 20px;
  overflow: hidden;
}

.signal-animation h3 {
  color: var(--secondary-color);
  margin-bottom: 20px;
  position: relative;
  display: inline-block;
}

.signal-animation h3::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 30px;
  height: 2px;
  background-color: var(--accent-color);
}

.animation-container {
  border: 2px dashed var(--border-color);
  border-radius: var(--border-radius);
  padding: 25px;
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--light-color);
  position: relative;
  overflow: hidden;
}

.animation-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(45deg, transparent 49%, var(--border-color) 49%, var(--border-color) 51%, transparent 51%);
  background-size: 20px 20px;
  opacity: 0.1;
}

.animation-placeholder {
  text-align: center;
  color: var(--secondary-color);
  background-color: white;
  padding: 20px 30px;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-sm);
  z-index: 1;
}

.note {
  font-size: 0.85rem;
  font-style: italic;
  margin-top: 12px;
  color: var(--accent-color);
}
</style>
