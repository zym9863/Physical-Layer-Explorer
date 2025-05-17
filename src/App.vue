<script setup lang="ts">
import { ref } from 'vue'
import NavBar from './components/NavBar.vue'
import MediaComparison from './components/MediaComparison.vue'
import SignalEncoder from './components/SignalEncoder.vue'

const activeTab = ref('media') // 'media' or 'encoder'
</script>

<template>
  <div class="app-container">
    <header>
      <h1>物理层漫游指南</h1>
      <NavBar :activeTab="activeTab" @change-tab="activeTab = $event" />
    </header>

    <main>
      <MediaComparison v-if="activeTab === 'media'" />
      <SignalEncoder v-if="activeTab === 'encoder'" />
    </main>

    <footer>
      <p>物理层漫游指南 &copy; {{ new Date().getFullYear() }}</p>
    </footer>
  </div>
</template>

<style>
:root {
  --primary-color: #3498db;
  --primary-color-rgb: 52, 152, 219;
  --secondary-color: #2c3e50;
  --secondary-color-rgb: 44, 62, 80;
  --accent-color: #1abc9c;
  --accent-color-rgb: 26, 188, 156;
  --background-color: #f8f9fa;
  --text-color: #2c3e50;
  --border-color: #e9ecef;
  --success-color: #2ecc71;
  --success-color-rgb: 46, 204, 113;
  --warning-color: #f39c12;
  --warning-color-rgb: 243, 156, 18;
  --danger-color: #e74c3c;
  --danger-color-rgb: 231, 76, 60;
  --light-color: #f8f9fa;
  --dark-color: #343a40;
  --shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 8px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 8px 16px rgba(0, 0, 0, 0.15);
  --border-radius: 8px;
  --transition-speed: 0.3s;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Noto Sans SC', 'Arial', sans-serif;
  background-color: var(--background-color);
  color: var(--text-color);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.app-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  transition: all var(--transition-speed) ease;
}

header {
  text-align: center;
  margin-bottom: 30px;
  position: relative;
}

header h1 {
  color: var(--primary-color);
  margin-bottom: 20px;
  font-weight: 700;
  letter-spacing: 1px;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
  position: relative;
  display: inline-block;
}

header h1::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 3px;
  background: linear-gradient(to right, var(--primary-color), var(--accent-color));
  border-radius: 3px;
}

main {
  background-color: white;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-md);
  padding: 25px;
  min-height: 70vh;
  transition: all var(--transition-speed) ease;
  position: relative;
  overflow: hidden;
}

main::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 5px;
  background: linear-gradient(to right, var(--primary-color), var(--accent-color));
}

footer {
  text-align: center;
  margin-top: 30px;
  color: var(--secondary-color);
  font-size: 0.9rem;
  padding: 15px 0;
  position: relative;
}
</style>
