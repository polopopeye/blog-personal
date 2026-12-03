import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';
import 'firebase/compat/auth';

// The Firebase *web* config is public by design: it ships inside every client
// bundle, and access is enforced by firestore.rules, not by these values.
//
// Next.js only inlines NEXT_PUBLIC_* when they exist at BUILD time. The Dokploy
// build passes no build args, so from 2026-07-08 the bundle shipped
// `apiKey: undefined`, and `firebase.auth()` (called by the sidebar on every
// page) threw `auth/invalid-api-key` and took the whole site down. The env vars
// still win when they are set; the defaults make the build self-sufficient.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_API_KEY || 'AIzaSyCrGBWA3bqK65YK7jaUuFWlr0hRLbUlj1A',
  authDomain:
    process.env.NEXT_PUBLIC_AUTH_DOMAIN || 'blog-personal-kenneth.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_PROJECT_ID || 'blog-personal-kenneth',
  storageBucket:
    process.env.NEXT_PUBLIC_STORAGE_BUCKET || 'blog-personal-kenneth.appspot.com',
  messagingSenderId:
    process.env.NEXT_PUBLIC_MESSAGING_SENDER_ID || '833941574074',
  appId:
    process.env.NEXT_PUBLIC_APP_ID || '1:833941574074:web:701c36ab165f5e84690d83',
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export default firebase;
