<script setup>
import { onMounted, ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useVocabStore } from '../stores/vocabStore'
import { useSRSStore, SKILL_VOCABULARY } from '../stores/srsStore'
import { RATING } from '../composables/useSRS'
import FlashCard from '../components/FlashCard.vue'
import ProgressBar from '../components/ProgressBar.vue'

const vocabStore = useVocabStore()
const srsStore = useSRSStore()

const queueIds = ref([])
const index = ref(0)
const revealed = ref(false)
const ready = ref(false)

onMounted(async () => {
  await vocabStore.load()
  await srsStore.load()
  queueIds.value = srsStore.dueItemIds(SKILL_VOCABULARY)
  ready.value = true
})

const currentId = computed(() => queueIds.value[index.value])
const current = computed(() => currentId.value && vocabStore.byId(currentId.value))
const isDone = computed(() => ready.value && index.value >= queueIds.value.length)
const percent = computed(() =>
  queueIds.value.length ? (index.value / queueIds.value.length) * 100 : 0
)

const ratingButtons = [
  { label: 'ลืมแล้ว', quality: RATING.AGAIN, class: 'bg-red-500' },
  { label: 'ยาก', quality: RATING.HARD, class: 'bg-orange-500' },
  { label: 'ได้', quality: RATING.GOOD, class: 'bg-secondary' },
  { label: 'ง่ายมาก', quality: RATING.EASY, class: 'bg-primary' },
]

async function rate(quality) {
  await srsStore.review(currentId.value, SKILL_VOCABULARY, quality)
  revealed.value = false
  index.value += 1
}
</script>

<template>
  <div>
    <h2 class="text-xl font-bold text-primary mb-4">ทบทวน (Review)</h2>

    <div v-if="!ready" class="text-center text-gray-500">กำลังโหลด...</div>

    <div v-else-if="queueIds.length === 0" class="text-center text-gray-600">
      <p class="mb-4">วันนี้ไม่มีคำที่ต้องทบทวนแล้ว 🎉</p>
      <RouterLink to="/" class="text-secondary underline">กลับหน้าแรก</RouterLink>
    </div>

    <div v-else-if="isDone" class="text-center">
      <p class="text-lg font-semibold text-primary mb-4">
        ทบทวนครบ {{ queueIds.length }} คำแล้ว 🎉
      </p>
      <RouterLink to="/" class="bg-gray-600 text-white px-4 py-2 rounded-lg inline-block">
        กลับหน้าแรก
      </RouterLink>
    </div>

    <div v-else>
      <ProgressBar :percent="percent" />
      <FlashCard :item="current" :revealed="revealed" />

      <button
        v-if="!revealed"
        class="w-full mt-6 bg-secondary text-white py-3 rounded-lg font-semibold hover:opacity-90"
        @click="revealed = true"
      >
        เฉลย
      </button>
      <div v-else class="grid grid-cols-2 gap-2 mt-6">
        <button
          v-for="btn in ratingButtons"
          :key="btn.label"
          :class="[btn.class, 'text-white py-3 rounded-lg font-semibold hover:opacity-90']"
          @click="rate(btn.quality)"
        >
          {{ btn.label }}
        </button>
      </div>
    </div>
  </div>
</template>
