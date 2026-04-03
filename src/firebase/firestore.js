import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  deleteField 
} from 'firebase/firestore';
import { db } from './config';

export const getUserData = async (userId) => {
  const userDoc = await getDoc(doc(db, 'users', userId));
  return userDoc.exists() ? { id: userDoc.id, ...userDoc.data() } : null;
};

export const updateUserProfile = async (userId, profileData) => {
  await updateDoc(doc(db, 'users', userId), {
    profile: profileData
  });
};

export const addProject = async (userId, project) => {
  const userData = await getUserData(userId);
  const projects = userData?.projects || [];
  const newProject = {
    id: Date.now().toString(),
    ...project,
    createdAt: new Date().toISOString()
  };
  projects.unshift(newProject);
  await updateDoc(doc(db, 'users', userId), { projects });
  return newProject;
};

export const updateProject = async (userId, projectId, projectData) => {
  const userData = await getUserData(userId);
  const projects = userData?.projects || [];
  const index = projects.findIndex(p => p.id === projectId);
  if (index !== -1) {
    projects[index] = { ...projects[index], ...projectData };
    await updateDoc(doc(db, 'users', userId), { projects });
  }
};

export const deleteProject = async (userId, projectId) => {
  const userData = await getUserData(userId);
  const projects = userData?.projects || [];
  const filtered = projects.filter(p => p.id !== projectId);
  await updateDoc(doc(db, 'users', userId), { projects: filtered });
};

export const addSkill = async (userId, skill) => {
  const userData = await getUserData(userId);
  const skills = userData?.skills || [];
  const newSkill = {
    id: Date.now().toString(),
    ...skill
  };
  skills.push(newSkill);
  await updateDoc(doc(db, 'users', userId), { skills });
  return newSkill;
};

export const updateSkill = async (userId, skillId, skillData) => {
  const userData = await getUserData(userId);
  const skills = userData?.skills || [];
  const index = skills.findIndex(s => s.id === skillId);
  if (index !== -1) {
    skills[index] = { ...skills[index], ...skillData };
    await updateDoc(doc(db, 'users', userId), { skills });
  }
};

export const deleteSkill = async (userId, skillId) => {
  const userData = await getUserData(userId);
  const skills = userData?.skills || [];
  const filtered = skills.filter(s => s.id !== skillId);
  await updateDoc(doc(db, 'users', userId), { skills: filtered });
};

export const addExperience = async (userId, experience) => {
  const userData = await getUserData(userId);
  const experiences = userData?.experience || [];
  const newExperience = {
    id: Date.now().toString(),
    ...experience
  };
  experiences.unshift(newExperience);
  await updateDoc(doc(db, 'users', userId), { experience: experiences });
  return newExperience;
};

export const updateExperience = async (userId, expId, expData) => {
  const userData = await getUserData(userId);
  const experiences = userData?.experience || [];
  const index = experiences.findIndex(e => e.id === expId);
  if (index !== -1) {
    experiences[index] = { ...experiences[index], ...expData };
    await updateDoc(doc(db, 'users', userId), { experience: experiences });
  }
};

export const deleteExperience = async (userId, expId) => {
  const userData = await getUserData(userId);
  const experiences = userData?.experience || [];
  const filtered = experiences.filter(e => e.id !== expId);
  await updateDoc(doc(db, 'users', userId), { experience: filtered });
};

export const addMessage = async (userId, message) => {
  const userData = await getUserData(userId);
  const messages = userData?.messages || [];
  const newMessage = {
    id: Date.now().toString(),
    ...message,
    read: false,
    createdAt: new Date().toISOString()
  };
  messages.unshift(newMessage);
  await updateDoc(doc(db, 'users', userId), { messages });
  return newMessage;
};

export const markMessageRead = async (userId, messageId) => {
  const userData = await getUserData(userId);
  const messages = userData?.messages || [];
  const index = messages.findIndex(m => m.id === messageId);
  if (index !== -1) {
    messages[index].read = true;
    await updateDoc(doc(db, 'users', userId), { messages });
  }
};

export const deleteMessage = async (userId, messageId) => {
  const userData = await getUserData(userId);
  const messages = userData?.messages || [];
  const filtered = messages.filter(m => m.id !== messageId);
  await updateDoc(doc(db, 'users', userId), { messages: filtered });
};

export const updateSettings = async (userId, settings) => {
  await updateDoc(doc(db, 'users', userId), {
    settings
  });
};
