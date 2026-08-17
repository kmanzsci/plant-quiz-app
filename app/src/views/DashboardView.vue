<script setup>
import { onMounted, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useVocabStore } from '../stores/vocabStore'
import { useSRSStore, SKILL_VOCABULARY } from '../stores/srsStore'

const vocabStore = useVocabStore()
const srsStore = useSRSStore()

onMounted(async () => {
  await vocabStore.load()
  await srsStore.load()
})

const totalCount = computed(() => vocabStore.items.length)
const studiedCount = computed(() => vocabStore.studiedItems.length)
const dueCount = computed(() => srsStore.dueCount(SKILL_VOCABULARY))
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-primary mb-1">สวัสดี 👋</h1>
    <p class="text-gray-600 mb-6">ระดับปัจจุบัน: N5 · หมวดคำศัพท์ (vocabulary)</p>

    <div class="grid grid-cols-3 gap-3 mb-6 text-center">
      <div class="bg-gray-50 rounded-lg p-3">
        <p class="text-2xl font-bold text-primary">{{ studiedCount }}/{{ totalCount }}</p>
        <p class="text-xs text-gray-500">เรียนแล้ว</p>
      </div>
      <div class="bg-gray-50 rounded-lg p-3">
        <p class="text-2xl font-bold text-accent">{{ dueCount }}</p>
        <p class="text-xs text-gray-500">รอทบทวนวันนี้</p>
      </div>
      <div class="bg-gray-50 rounded-lg p-3">
        <p class="text-2xl font-bold text-secondary">{{ totalCount - studiedCount }}</p>
        <p class="text-xs text-gray-500">คำใหม่</p>
      </div>
    </div>

    <div class="flex flex-col gap-3">
      <RouterLink
        to="/study"
        class="bg-secondary text-white text-center py-3 rounded-lg font-semibold hover:opacity-90"
      >
        เรียนคำศัพท์ใหม่
      </RouterLink>
      <RouterLink
        to="/review"
        class="bg-accent text-white text-center py-3 rounded-lg font-semibold hover:opacity-90"
      >
        ทบทวน ({{ dueCount }} คำ)
      </RouterLink>
      <RouterLink
        to="/quiz"
        class="bg-gray-600 text-white text-center py-3 rounded-lg font-semibold hover:opacity-90"
      >
        ทำแบบทดสอบ
      </RouterLink>
    </div>
  </div>
</template>
