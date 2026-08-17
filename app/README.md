# 日本語学習 — Japanese Learning App

Phase 1 scaffold ตามแผนใน [`../ARCHITECTURE.md`](../ARCHITECTURE.md): Vite + Vue 3 (JavaScript) + Pinia + IndexedDB.

ขอบเขตเฟสนี้: คำศัพท์ N5 เท่านั้น ครบวงจร **Study → Review (SRS) → Quiz**

## Getting started

```bash
npm install
npm run dev      # dev server
npm run build    # production build
npm run preview  # preview production build
```

## โครงสร้าง

- `src/data/n5/vocabulary.json` — เนื้อหาคำศัพท์ N5 ตัวอย่าง (25 คำ), schema ตาม ARCHITECTURE.md
- `src/composables/useSRS.js` — อัลกอริทึม SM-2, SRS state คีย์ด้วย `(itemId, skill)`
- `src/composables/useIndexedDB.js` — persistence layer (ผ่าน `idb`)
- `src/stores/vocabStore.js` — คำศัพท์ + สถานะ "เรียนแล้ว"
- `src/stores/srsStore.js` — SRS records + คิวทบทวนที่ถึงกำหนด
- `src/views/` — `DashboardView`, `StudyView`, `ReviewView`, `QuizView`
- `src/router/index.js` — เส้นทาง `/`, `/study`, `/review`, `/quiz`

## ถัดไป (Phase 2+)

ดู roadmap เต็มใน `../ARCHITECTURE.md` — เพิ่ม kanji/grammar, radar chart, Reading/Listening/Writing/Speaking Lab
