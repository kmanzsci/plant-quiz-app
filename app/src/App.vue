<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-screen bg-[#f0f7f2] text-[#333] flex flex-col items-center py-6 px-4">
    <div class="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6 sm:p-8">
      <header class="flex items-center justify-between mb-6">
        <RouterLink to="/" class="text-xl font-bold text-primary">日本語学習</RouterLink>
        <nav class="flex gap-3 text-sm">
          <RouterLink to="/study" class="hover:text-primary">Study</RouterLink>
          <RouterLink to="/review" class="hover:text-primary">Review</RouterLink>
          <RouterLink to="/quiz" class="hover:text-primary">Quiz</RouterLink>
        </nav>
      </header>
      <RouterView />
    </div>
  </div>
</template>
