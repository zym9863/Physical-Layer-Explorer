<script setup lang="ts">
import type { MediaType } from '../utils/mediaData';

defineProps<{
  media: MediaType;
  selected: boolean;
}>();

defineEmits<{
  (e: 'select'): void;
}>();
</script>

<template>
  <div class="media-card" :class="{ selected }" @click="$emit('select')">
    <div class="media-header">
      <h3>{{ media.name }}</h3>
      <div class="media-image">
        <img :src="'/images/' + media.image" :alt="media.name" />
      </div>
    </div>

    <div class="media-description">
      {{ media.description }}
    </div>

    <div class="media-properties" v-if="selected">
      <h4>主要特性</h4>
      <div class="property">
        <span class="property-name">带宽：</span>
        <span class="property-value">{{ media.properties.bandwidth }}</span>
      </div>
      <div class="property">
        <span class="property-name">衰减：</span>
        <span class="property-value">{{ media.properties.attenuation }}</span>
      </div>
      <div class="property">
        <span class="property-name">抗噪性：</span>
        <span class="property-value">{{ media.properties.noiseImmunity }}</span>
      </div>
      <div class="property">
        <span class="property-name">成本：</span>
        <span class="property-value">{{ media.properties.cost }}</span>
      </div>
      <div class="property">
        <span class="property-name">最大距离：</span>
        <span class="property-value">{{ media.properties.maxDistance }}</span>
      </div>

      <h4>应用场景</h4>
      <ul class="applications">
        <li v-for="app in media.properties.applications" :key="app">{{ app }}</li>
      </ul>

      <div class="pros-cons">
        <div class="pros">
          <h4>优点</h4>
          <ul>
            <li v-for="pro in media.advantages" :key="pro">{{ pro }}</li>
          </ul>
        </div>
        <div class="cons">
          <h4>缺点</h4>
          <ul>
            <li v-for="con in media.disadvantages" :key="con">{{ con }}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.media-card {
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  padding: 20px;
  margin-bottom: 25px;
  transition: all var(--transition-speed) ease;
  cursor: pointer;
  background-color: white;
  position: relative;
  overflow: hidden;
}

.media-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-3px);
}

.media-card.selected {
  border-color: var(--primary-color);
  box-shadow: var(--shadow-md);
}

.media-card.selected::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 5px;
  height: 100%;
  background: linear-gradient(to bottom, var(--primary-color), var(--accent-color));
}

.media-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.media-header h3 {
  color: var(--primary-color);
  margin: 0;
  font-weight: 600;
  font-size: 1.3rem;
}

.media-image {
  width: 70px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--light-color);
  border-radius: 50%;
  padding: 10px;
  box-shadow: var(--shadow-sm);
}

.media-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.media-description {
  margin-bottom: 20px;
  color: var(--text-color);
  line-height: 1.6;
  font-size: 0.95rem;
}

.media-properties {
  border-top: 1px solid var(--border-color);
  padding-top: 20px;
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.media-properties h4 {
  color: var(--secondary-color);
  margin: 15px 0 12px;
  font-size: 1.1rem;
  position: relative;
  display: inline-block;
}

.media-properties h4::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 30px;
  height: 2px;
  background-color: var(--accent-color);
}

.property {
  margin-bottom: 8px;
  display: flex;
  align-items: baseline;
}

.property-name {
  font-weight: bold;
  color: var(--secondary-color);
  min-width: 80px;
}

.property-value {
  color: var(--text-color);
}

.applications {
  list-style-type: none;
  padding-left: 5px;
  margin-bottom: 20px;
}

.applications li {
  position: relative;
  padding-left: 20px;
  margin-bottom: 5px;
  color: var(--text-color);
}

.applications li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--accent-color);
  font-weight: bold;
}

.pros-cons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin-top: 15px;
}

.pros h4, .cons h4 {
  margin-bottom: 10px;
}

.pros ul, .cons ul {
  list-style-type: none;
  padding-left: 5px;
}

.pros li, .cons li {
  position: relative;
  padding-left: 20px;
  margin-bottom: 5px;
  font-size: 0.9rem;
}

.pros li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--success-color);
}

.cons li::before {
  content: '✗';
  position: absolute;
  left: 0;
  color: var(--danger-color);
}

.pros h4 {
  color: var(--success-color);
}

.cons h4 {
  color: var(--danger-color);
}
</style>
