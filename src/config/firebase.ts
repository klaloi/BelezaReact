import { initializeApp, getApps } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { env } from './env'

const app = getApps().length === 0
  ? initializeApp(env.firebase)
  : getApps()[0]

export const db      = getFirestore(app)
export const storage = getStorage(app)
export default app