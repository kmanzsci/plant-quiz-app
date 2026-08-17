<script setup>
defineProps({
  item: { type: Object, required: true },
  revealed: { type: Boolean, default: false },
})
</script>

<template>
  <div class="border border-gray-200 rounded-xl p-6 text-center bg-gray-50">
    <p class="text-4xl font-bold mb-2">{{ item.term }}</p>
    <template v-if="revealed">
      <p class="text-lg text-secondary mb-1">{{ item.reading }}</p>
      <p class="text-xl mb-4">{{ item.meaning_th }}</p>
      <p v-if="item.example" class="text-sm text-gray-600 italic">
        {{ item.example.jp }}<br />{{ item.example.th }}
      </p>
    </template>
  </div>
</template>
