import { openDB } from 'idb'

const DB_NAME = 'japanese-learning-app'
const DB_VERSION = 1

export const STORES = {
  SRS: 'srsRecords',
  STUDIED: 'studiedItems',
}

let dbPromise = null

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORES.SRS)) {
          db.createObjectStore(STORES.SRS, { keyPath: 'id' })
        }
        if (!db.objectStoreNames.contains(STORES.STUDIED)) {
          db.createObjectStore(STORES.STUDIED, { keyPath: 'itemId' })
        }
      },
    })
  }
  return dbPromise
}

export async function getAll(storeName) {
  return (await getDB()).getAll(storeName)
}

export async function put(storeName, value) {
  return (await getDB()).put(storeName, value)
}

export async function get(storeName, key) {
  return (await getDB()).get(storeName, key)
}
