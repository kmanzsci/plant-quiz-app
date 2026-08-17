<script setup>
import { onMounted, ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useVocabStore } from '../stores/vocabStore'
import ProgressBar from '../components/ProgressBar.vue'

const MIN_ITEMS_REQUIRED = 4
const QUESTION_COUNT = 10
const CHOICE_COUNT = 4

const vocabStore = useVocabStore()

const ready = ref(false)
const questions = ref([])
const index = ref(0)
const selected = ref(null)
const score = ref(0)

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function buildQuestions() {
  const pool = vocabStore.studiedItems
  const picked = shuffle(pool).slice(0, Math.min(QUESTION_COUNT, pool.length))
  questions.value = picked.map((item) => {
    const distractors = shuffle(pool.filter((p) => p.id !== item.id))
      .slice(0, CHOICE_COUNT - 1)
      .map((p) => p.meaning_th)
    const choices = shuffle([item.meaning_th, ...distractors])
    return { item, choices, correctAnswer: item.meaning_th }
  })
  index.value = 0
  selected.value = null
  score.value = 0
}

onMounted(async () => {
  await vocabStore.load()
  if (vocabStore.studiedItems.length >= MIN_ITEMS_REQUIRED) {
    buildQuestions()
  }
  ready.value = true
})

const current = computed(() => questions.value[index.value])
const isDone = computed(() => ready.value && index.value >= questions.value.length)
const percent = computed(() =>
  questions.value.length ? (index.value / questions.value.length) * 100 : 0
)

function choose(choice) {
  if (selected.value !== null) return
  selected.value = choice
  if (choice === current.value.correctAnswer) score.value += 1
}

function next() {
  selected.value = null
  index.value += 1
}
</script>

<template>
  <div>
    <h2 class="text-xl font-bold text-primary mb-4">แบบทดสอบ (Quiz)</h2>

    <div v-if="!ready" class="text-center text-gray-500">กำลังโหลด...</div>

    <div
      v-else-if="vocabStore.studiedItems.length < MIN_ITEMS_REQUIRED"
      class="text-center text-gray-600"
    >
      <p class="mb-4">
        ต้องเรียนคำศัพท์อย่างน้อย {{ MIN_ITEMS_REQUIRED }} คำก่อนทำแบบทดสอบ
      </p>
      <RouterLink to="/study" class="text-secondary underline">ไปเรียนคำศัพท์</RouterLink>
    </div>

    <div v-else-if="isDone" class="text-center">
      <p class="text-lg font-semibold mb-2">สรุปผล</p>
      <p class="text-3xl font-bold text-accent mb-6">
        {{ score }} / {{ questions.length }}
      </p>
      <div class="flex gap-3 justify-center">
        <button
          class="bg-secondary text-white px-4 py-2 rounded-lg"
          @click="buildQuestions"
        >
          ทำอีกครั้ง
        </button>
        <RouterLink to="/" class="bg-gray-600 text-white px-4 py-2 rounded-lg">
          กลับหน้าแรก
        </RouterLink>
      </div>
    </div>

    <div v-else>
      <ProgressBar :percent="percent" />
      <p class="text-sm text-gray-500 mb-2">
        ข้อ {{ index + 1 }} / {{ questions.length }}
      </p>
      <p class="text-3xl font-bold text-center mb-6">{{ current.item.term }}</p>

      <div class="grid grid-cols-1 gap-2 mb-4">
        <button
          v-for="choice in current.choices"
          :key="choice"
          class="border rounded-lg py-3 px-4 text-left transition"
          :class="{
            'bg-green-100 border-green-500': selected && choice === current.correctAnswer,
            'bg-red-100 border-red-500':
              selected === choice && choice !== current.correctAnswer,
            'border-gray-300 hover:border-secondary': !selected,
          }"
          :disabled="selected !== null"
          @click="choose(choice)"
        >
          {{ choice }}
        </button>
      </div>

      <div v-if="selected !== null" class="text-left p-4 rounded-lg bg-green-50 border-l-4 border-secondary mb-4">
        <p v-if="selected === current.correctAnswer" class="font-semibold text-primary">
          ถูกต้อง! 🎉
        </p>
        <p v-else class="font-semibold text-red-600">
          ยังไม่ถูก — คำตอบคือ「{{ current.correctAnswer }}」
        </p>
        <p class="text-sm text-gray-600 mt-1">
          {{ current.item.reading }} — {{ current.item.example?.jp }}
        </p>
      </div>

      <button
        v-if="selected !== null"
        class="w-full bg-accent text-white py-3 rounded-lg font-semibold hover:opacity-90"
        @click="next"
      >
        ข้อถัดไป
      </button>
    </div>
  </div>
</template>
