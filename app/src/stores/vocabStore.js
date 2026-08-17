import { defineStore } from 'pinia'
import n5Vocabulary from '../data/n5/vocabulary.json'
import { STORES, getAll, put } from '../composables/useIndexedDB'

export const useVocabStore = defineStore('vocab', {
  state: () => ({
    items: n5Vocabulary,
    studiedItemIds: new Set(),
    loaded: false,
  }),
  getters: {
    unstudiedItems(state) {
      return state.items.filter((item) => !state.studiedItemIds.has(item.id))
    },
    studiedItems(state) {
      return state.items.filter((item) => state.studiedItemIds.has(item.id))
    },
    byId(state) {
      return (id) => state.items.find((item) => item.id === id)
    },
  },
  actions: {
    async load() {
      if (this.loaded) return
      const studied = await getAll(STORES.STUDIED)
      this.studiedItemIds = new Set(studied.map((s) => s.itemId))
      this.loaded = true
    },
    async markStudied(itemId) {
      this.studiedItemIds.add(itemId)
      await put(STORES.STUDIED, { itemId, studiedAt: new Date().toISOString() })
    },
  },
})
