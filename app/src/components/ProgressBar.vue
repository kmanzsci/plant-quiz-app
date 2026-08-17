<script setup>
defineProps({
  percent: { type: Number, required: true },
})
</script>

<template>
  <div class="w-full bg-gray-200 rounded-full my-4 overflow-hidden">
    <div
      class="h-5 bg-secondary text-white text-xs leading-5 text-center transition-all duration-500"
      :style="{ width: `${percent}%` }"
    >
      {{ Math.round(percent) }}%
    </div>
  </div>
</template>
