<script setup lang="ts">
defineProps<{
  activeTab: string
}>()

defineEmits<{
  (e: 'change-tab', tab: string): void
}>()
</script>

<template>
  <nav class="navbar">
    <div
      class="nav-item"
      :class="{ active: activeTab === 'media' }"
      @click="$emit('change-tab', 'media')"
    >
      传输介质特性对比
    </div>
    <div
      class="nav-item"
      :class="{ active: activeTab === 'encoder' }"
      @click="$emit('change-tab', 'encoder')"
    >
      信号编码/调制模拟器
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-bottom: 25px;
  padding: 5px;
  border-radius: var(--border-radius);
  background-color: var(--light-color);
  box-shadow: var(--shadow-sm);
}

.nav-item {
  padding: 12px 25px;
  border-radius: var(--border-radius);
  cursor: pointer;
  transition: all var(--transition-speed) ease;
  background-color: transparent;
  color: var(--secondary-color);
  font-weight: 500;
  position: relative;
  overflow: hidden;
  z-index: 1;
}

.nav-item::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(to right, var(--primary-color), var(--accent-color));
  transform: scaleX(0);
  transform-origin: right;
  transition: transform var(--transition-speed) ease;
  z-index: -1;
}

.nav-item:hover {
  color: var(--primary-color);
}

.nav-item:hover::before {
  transform: scaleX(1);
  transform-origin: left;
}

.nav-item.active {
  background-color: var(--primary-color);
  color: white;
  box-shadow: var(--shadow-sm);
}

.nav-item.active::before {
  display: none;
}
</style>
