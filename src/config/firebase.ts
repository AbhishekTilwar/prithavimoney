import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyCPuRaH2wNtS5jtJdgM8EKj1TMdb3DSqB4',
  authDomain: 'prithavimoney.firebaseapp.com',
  projectId: 'prithavimoney',
  storageBucket: 'prithavimoney.firebasestorage.app',
  messagingSenderId: '527216539990',
  appId: '1:527216539990:web:b0d4315c51b7c90fabbef7',
  measurementId: 'G-5E6Q3VS2EG',
}

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
export default app
