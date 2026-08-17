<script setup>
import { onMounted, ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useVocabStore } from '../stores/vocabStore'
import { useSRSStore, SKILL_VOCABULARY } from '../stores/srsStore'
import FlashCard from '../components/FlashCard.vue'
import ProgressBar from '../components/ProgressBar.vue'

const vocabStore = useVocabStore()
const srsStore = useSRSStore()

const queue = ref([])
const index = ref(0)
const ready = ref(false)

onMounted(async () => {
  await vocabStore.load()
  await srsStore.load()
  queue.value = [...vocabStore.unstudiedItems]
  ready.value = true
})

const current = computed(() => queue.value[index.value])
const isDone = computed(() => ready.value && index.value >= queue.value.length)
const percent = computed(() =>
  queue.value.length ? (index.value / queue.value.length) * 100 : 0
)

async function markLearned() {
  const item = current.value
  await vocabStore.markStudied(item.id)
  await srsStore.ensureRecord(item.id, SKILL_VOCABULARY)
  index.value += 1
}
</script>

<template>
  <div>
    <h2 class="text-xl font-bold text-primary mb-4">เรียนคำศัพท์ใหม่</h2>

    <div v-if="!ready" class="text-center text-gray-500">กำลังโหลด...</div>

    <div v-else-if="queue.length === 0" class="text-center text-gray-600">
      <p class="mb-4">คุณเรียนครบทุกคำแล้ว 🎉</p>
      <RouterLink to="/" class="text-secondary underline">กลับหน้าแรก</RouterLink>
    </div>

    <div v-else-if="isDone" class="text-center">
      <p class="text-lg font-semibold text-primary mb-4">
        เรียนครบ {{ queue.length }} คำในรอบนี้แล้ว 🎉
      </p>
      <div class="flex gap-3 justify-center">
        <RouterLink to="/review" class="bg-accent text-white px-4 py-2 rounded-lg">
          ไปทบทวน
        </RouterLink>
        <RouterLink to="/" class="bg-gray-600 text-white px-4 py-2 rounded-lg">
          กลับหน้าแรก
        </RouterLink>
      </div>
    </div>

    <div v-else>
      <ProgressBar :percent="percent" />
      <FlashCard :item="current" :revealed="true" />
      <button
        class="w-full mt-6 bg-secondary text-white py-3 rounded-lg font-semibold hover:opacity-90"
        @click="markLearned"
      >
        จำได้แล้ว ({{ index + 1 }}/{{ queue.length }})
      </button>
    </div>
  </div>
</template>
