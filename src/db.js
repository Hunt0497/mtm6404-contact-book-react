import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyCK93SiBvFIlCTbDi_IpgEHypf0-9a_Lu8',
  authDomain: 'mtm6404-contact-book-fa15f.firebaseapp.com',
  projectId: 'mtm6404-contact-book-fa15f',
  appId: '1:209679349094:web:7ad3a8b2b205616b2ec4a7'
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export default db
