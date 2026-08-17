import { defineStore } from 'pinia'
import { STORES, getAll, put } from '../composables/useIndexedDB'
import { createSRSRecord, reviewItem, isDue, srsRecordId } from '../composables/useSRS'

// Phase 1 only exercises vocabulary recall; the 'skill' key lets later
// phases (reading/listening/writing/speaking) track SRS state separately
// for the same item without colliding.
export const SKILL_VOCABULARY = 'vocabulary'

export const useSRSStore = defineStore('srs', {
  state: () => ({
    records: {}, // id (itemId::skill) -> record
    loaded: false,
  }),
  getters: {
    dueItemIds(state) {
      return (skill) =>
        Object.values(state.records)
          .filter((r) => r.skill === skill && isDue(r))
          .map((r) => r.itemId)
    },
    dueCount(state) {
      return (skill) => this.dueItemIds(skill).length
    },
    recordFor(state) {
      return (itemId, skill) => state.records[srsRecordId(itemId, skill)]
    },
  },
  actions: {
    async load() {
      if (this.loaded) return
      const all = await getAll(STORES.SRS)
      this.records = Object.fromEntries(all.map((r) => [r.id, r]))
      this.loaded = true
    },
    async ensureRecord(itemId, skill) {
      const id = srsRecordId(itemId, skill)
      if (!this.records[id]) {
        const record = createSRSRecord(itemId, skill)
        this.records[id] = record
        await put(STORES.SRS, record)
      }
      return this.records[id]
    },
    async review(itemId, skill, quality) {
      const current = await this.ensureRecord(itemId, skill)
      const updated = reviewItem(current, quality)
      this.records[updated.id] = updated
      await put(STORES.SRS, updated)
      return updated
    },
  },
})
