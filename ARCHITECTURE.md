# สถาปัตยกรรมแอปฝึกภาษาญี่ปุ่น (N5 → N1)

> เอกสารนี้เป็นแผนออกแบบสถาปัตยกรรมสำหรับแอปฝึกภาษาญี่ปุ่นตัวใหม่ในโปรเจกต์นี้
> หมายเหตุ: `plant-quiz.html` ในโปรเจกต์เป็นไฟล์ export จาก Cocoa HTML Writer ที่ห่อซอร์สโค้ดไว้เป็นข้อความ escape ภายใน `<p>` tag (ไม่ใช่ HTML/JS ที่รันได้จริง) จึงไม่มีโค้ดใช้งานได้ในโปรเจกต์นี้ให้ต่อยอด — แอปนี้เริ่มออกแบบใหม่ทั้งหมด

## 1. ภาพรวมโปรเจกต์

**เป้าหมาย**: แอปฝึกภาษาญี่ปุ่นที่พาผู้เรียนจากระดับเริ่มต้น (N5) ไปจนถึงระดับสูงสุด (N1) ตามมาตรฐาน JLPT ครอบคลุมครบ 4 ทักษะ — **อ่าน ฟัง เขียน พูด** — ไม่ใช่แค่ทดสอบคำศัพท์แบบ multiple choice

**กลุ่มผู้ใช้เป้าหมาย**: ผู้เรียนภาษาญี่ปุ่นด้วยตนเอง (self-learner) ที่ต้องการฝึกสม่ำเสมอทุกวันแบบ microlearning บนมือถือ/เว็บ

## 2. หลักการออกแบบ (Design Principles)

| หลักการ | คำอธิบาย |
|---|---|
| **Spaced Repetition (SRS)** | ใช้อัลกอริทึม SM-2 ควบคุมคิวทบทวน แทนการทำข้อสอบครั้งเดียวจบ |
| **Adaptive difficulty** | ปลดล็อกระดับถัดไปเมื่อผ่านเกณฑ์ ไม่ใช่เรียงตายตัว |
| **Microlearning** | เซสชันสั้น 5–10 นาที เหมาะกับฝึกทุกวัน |
| **Multimodal input** | มีเสียง ภาพ ตัวอย่างประโยค ไม่ใช่ text-only |
| **Immediate + explanatory feedback** | บอกทันทีว่าถูก/ผิด พร้อมอธิบายเหตุผล |
| **Gamification เบา ๆ** | streak, XP, badge ต่อระดับ เพื่อรักษาแรงจูงใจระยะยาว |
| **Local-first data** | เก็บ progress/SRS state ในเครื่องผู้ใช้ก่อน ไม่ผูกกับ backend ตั้งแต่ต้น |
| **Mobile-first / PWA** | responsive และใช้งาน offline ได้ |

## 3. Tech Stack

| ส่วนประกอบ | ตัวเลือก | เหตุผล |
|---|---|---|
| Build tool + framework | **Vite + Vue 3 (Composition API)** | เอกสารดี เรียนรู้ง่าย เหมาะกับแอปหลายหน้าจอ/สถานะซับซ้อน. ทางเลือกสำรอง: Svelte + SvelteKit (bundle เล็กกว่า) ประเมินภายหลังได้หากต้องการ |
| State management | Pinia | มาตรฐานคู่ Vue 3, จัดการ state ของ SRS queue / ผู้ใช้ / progress |
| Local persistence | IndexedDB ผ่าน library `idb` | เก็บ progress และ SRS state ปริมาณมากได้ดีกว่า localStorage |
| CSS | Tailwind CSS | ต่อเนื่องจากแนวทางเดิมของโปรเจกต์ |
| Chart | Chart.js | ใช้ทำ radar chart แสดงความสามารถต่อทักษะบน Dashboard (มีอยู่แล้วในแอปเดิมของโปรเจกต์) |
| Speech-to-Text / Text-to-Speech | Web Speech API (`SpeechRecognition`, `SpeechSynthesis`) | ฝึกพูด/ออกเสียง ไม่ต้องพึ่ง backend ภายนอกใน MVP |
| อัดเสียงเทียบ | `MediaRecorder` API | อัดเสียงผู้ใช้เทียบกับเสียงต้นฉบับ |
| ฝึกเขียนคันจิ | HTML `<canvas>` + ข้อมูล stroke จาก KanjiVG (SVG) | ตรวจลำดับ/ทิศทางขีดคันจิ |

## 4. โครงสร้างโฟลเดอร์เป้าหมาย

```
src/
  components/       # UI ที่ใช้ซ้ำ (Card, ProgressBar, FeedbackBox, ...)
  views/            # หน้าจอหลัก (Dashboard, StudyMode, ReviewMode, QuizMode, ...)
  stores/           # Pinia stores (user, srs, progress)
  composables/      # ตรรกะที่ reuse ได้ (useSRS, useSpeechRecognition, useTTS)
  data/
    n5/ { vocabulary.json, kanji.json, grammar.json, listening.json, reading.json }
    n4/ ...
    n3/ ...
    n2/ ...
    n1/ ...
  assets/
    audio/
public/
```

## 5. Content Data Model

ทุกไอเทมเนื้อหาใช้ schema เดียวกัน ไม่ว่าจะเป็นระดับ/ทักษะใด:

```json
{
  "id": "n5-voc-0021",
  "level": "N5",
  "type": "vocabulary",
  "term": "食べる",
  "reading": "たべる",
  "meaning_th": "กิน",
  "example": { "jp": "朝ごはんを食べます。", "th": "กินข้าวเช้า" },
  "audio": "audio/n5/taberu.mp3",
  "pitchPattern": "LHH",
  "strokeOrderRef": null,
  "tags": ["verb", "ru-verb", "daily-life"]
}
```

- `strokeOrderRef` ใช้เฉพาะไอเทมประเภทคันจิ (อ้างอิงไฟล์ KanjiVG)
- `pitchPattern` ใช้กับไอเทมที่ต้องฝึกออกเสียง (โมดูล Speaking Lab)

## 6. SRS Data Model

**หลักการสำคัญ**: เก็บ state ของ SRS แยกต่อ **(itemId, skillType)** ไม่ใช่ต่อ itemId เดียว เพราะ "รู้คำนี้ตอนอ่าน" ไม่ได้แปลว่า "ฟัง/พูด/เขียนคำนี้ได้"

```json
{ "itemId": "n5-voc-0021", "skill": "reading",   "box": 3, "easeFactor": 2.3, "nextReview": "2026-08-22" }
{ "itemId": "n5-voc-0021", "skill": "writing",   "box": 1, "easeFactor": 2.1, "nextReview": "2026-08-19" }
{ "itemId": "n5-voc-0021", "skill": "listening", "box": 2, "easeFactor": 2.2, "nextReview": "2026-08-20" }
```

ทุกครั้งที่เปิดแอป ระบบ query ไอเทมที่ `nextReview <= today` มาสร้างคิวทบทวนของวันนั้น ตามอัลกอริทึม SM-2 (ปรับ `easeFactor` และระยะเวลาทบทวนถัดไปตามคุณภาพคำตอบของผู้ใช้)

## 7. โครงสร้างโมดูล/หน้าจอแอป

```
Dashboard (ภาพรวม: ระดับปัจจุบัน, radar chart ต่อทักษะ, streak)
 ├─ Placement Test        → ประเมินระดับเริ่มต้น ไม่บังคับเริ่ม N5 เสมอไป
 ├─ Study Mode             → เรียนไอเทมใหม่ (vocab / kanji / grammar)
 ├─ Review Mode (SRS)      → ทบทวนตามคิวความจำ แยกต่อ skill
 ├─ Quiz Mode               → question → feedback → score (ต่อยอดแพทเทิร์นเดิม)
 ├─ Reading Lab             → บทอ่าน + furigana toggle + tap-to-lookup + speed reading
 ├─ Listening Lab           → dictation, shadowing, minimal pairs, comprehension quiz
 ├─ Writing Lab             → canvas คันจิ, sentence construction, journal mode
 ├─ Speaking Lab            → STT pronunciation, pitch accent visualizer, roleplay
 └─ Progress & Level-up     → เงื่อนไขปลดล็อกระดับถัดไป
```

## 8. ฟังก์ชันต่อทักษะ (สรุป)

- **อ่าน**: furigana toggle, tap-to-lookup dictionary, reading passages ตามระดับ, speed reading (WPM), extensive reading library
- **ฟัง**: ปรับความเร็วเสียง, dictation drill, shadowing, minimal pairs, listening comprehension quiz, transcript reveal
- **เขียน**: kanji stroke-order practice (canvas), handwriting recall test, sentence construction, fill-in-the-blank grammar, journal mode, kana/romaji IME trainer
- **พูด**: pronunciation practice ผ่าน STT, record & playback comparison, pitch accent visualizer, roleplay/conversation practice, shadowing with self-recording

## 9. เงื่อนไขเลื่อนระดับ (Level-up logic)

ปลดล็อกระดับถัดไปเมื่อผู้เรียนผ่านเกณฑ์ทุกข้อของระดับปัจจุบัน:

- ความแม่นยำสะสม ≥ 80% ในแต่ละสายทักษะ (ไม่ใช่แค่คะแนนรวม)
- สัดส่วนไอเทมคำศัพท์/คันจิ/ไวยากรณ์ที่ขึ้นถึง SRS box สูงสุด ≥ เกณฑ์ที่กำหนด (เช่น 70%)
- ผ่าน Quiz/Test Mode ของระดับนั้นอย่างน้อย 1 ครั้ง

## 10. Roadmap (แบ่งเฟส)

| เฟส | ขอบเขต |
|---|---|
| Phase 1 (MVP) | Scaffold Vite + Vue 3, N5 vocabulary เท่านั้น, ครบวงจร Study → Review (SRS) → Quiz |
| Phase 2 | เพิ่ม N5 kanji + grammar, Dashboard พร้อม radar chart |
| Phase 3 | Reading Lab + Listening Lab |
| Phase 4 | Writing Lab (canvas คันจิ, journal mode) |
| Phase 5 | Speaking Lab (STT, pitch accent visualizer) |
| Phase 6 | ขยายเนื้อหาให้ครบ N4 → N1 ทุกทักษะ |

## 11. Open Questions / Non-goals (รอบนี้)

- ยังไม่ตัดสินใจเรื่อง backend sync ข้ามอุปกรณ์ (เริ่มจาก local-first ก่อน)
- ยังไม่ตัดสินใจแหล่งข้อมูลเสียง/คันจิที่ใช้จริง (ประเด็นลิขสิทธิ์เนื้อหาเสียงต้นฉบับ)
- ยังไม่ scaffold โค้ดจริงในรอบนี้ — เอกสารนี้ใช้เป็นจุดเริ่มต้นสำหรับ Phase 1 ในรอบถัดไป
