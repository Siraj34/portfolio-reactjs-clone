import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, googleProvider } from './config';

export const registerWithEmail = async (email, password, name) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(userCredential.user, { displayName: name });
  
  await setDoc(doc(db, 'users', userCredential.user.uid), {
    profile: {
      name,
      email,
      avatar: null,
      bio: '',
      social: {}
    },
    projects: [],
    skills: [],
    experience: [],
    messages: [],
    settings: {
      theme: 'dark',
      notifications: true
    },
    createdAt: serverTimestamp()
  });
  
  return userCredential.user;
};

export const loginWithEmail = async (email, password) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
};

export const loginWithGoogle = async () => {
  const userCredential = await signInWithPopup(auth, googleProvider);
  
  const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
  
  if (!userDoc.exists()) {
    await setDoc(doc(db, 'users', userCredential.user.uid), {
      profile: {
        name: userCredential.user.displayName,
        email: userCredential.user.email,
        avatar: userCredential.user.photoURL,
        bio: '',
        social: {}
      },
      projects: [],
      skills: [],
      experience: [],
      messages: [],
      settings: {
        theme: 'dark',
        notifications: true
      },
      createdAt: serverTimestamp()
    });
  }
  
  return userCredential.user;
};

export const resetPassword = async (email) => {
  await sendPasswordResetEmail(auth, email);
};

export const logout = async () => {
  await signOut(auth);
};

export const subscribeToAuthChanges = (callback) => {
  return onAuthStateChanged(auth, callback);
};

export const getCurrentUser = () => auth.currentUser;
