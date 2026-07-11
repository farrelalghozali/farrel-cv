import { 
  collection, 
  getDocs, 
  getDoc,
  doc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy 
} from 'firebase/firestore';
import { db, auth } from './firebase';
import { Certificate, Skill, Project, Profile } from '../types';
import { certificatesData, skillsData, projectsData, profileData } from '../data';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid || null,
      email: auth?.currentUser?.email || null,
      emailVerified: auth?.currentUser?.emailVerified || null,
      isAnonymous: auth?.currentUser?.isAnonymous || null,
      tenantId: auth?.currentUser?.tenantId || null,
      providerInfo: auth?.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Helper to check if a collection is empty and seed it if so
export async function seedDatabaseIfEmpty() {
  if (!db) return;
  try {
    // 1. Certificates
    const certsRef = collection(db, 'certificates');
    const certsSnap = await getDocs(certsRef);
    if (certsSnap.empty) {
      console.log('Seeding certificates...');
      for (const cert of certificatesData) {
        await setDoc(doc(db, 'certificates', cert.id), cert);
      }
    }

    // 2. Skills
    const skillsRef = collection(db, 'skills');
    const skillsSnap = await getDocs(skillsRef);
    if (skillsSnap.empty) {
      console.log('Seeding skills...');
      for (const skill of skillsData) {
        const skillId = skill.name.replace(/[^a-zA-Z0-9]/g, '_');
        await setDoc(doc(db, 'skills', skillId), skill);
      }
    }

    // 3. Projects
    const projectsRef = collection(db, 'projects');
    const projectsSnap = await getDocs(projectsRef);
    if (projectsSnap.empty) {
      console.log('Seeding projects...');
      for (const project of projectsData) {
        await setDoc(doc(db, 'projects', project.id), project);
      }
    }

    // 4. Profile
    const profileRef = doc(db, 'profile', 'main');
    const profileSnap = await getDoc(profileRef);
    if (!profileSnap.exists()) {
      console.log('Seeding profile...');
      await setDoc(profileRef, profileData);
    }
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

// === Certificates Service ===
export async function getCertificates(): Promise<Certificate[]> {
  if (!db) return certificatesData;
  const path = 'certificates';
  try {
    const certsRef = collection(db, path);
    const certsSnap = await getDocs(certsRef);
    if (certsSnap.empty) {
      // Only seed if user is the admin to avoid permission issues for guests
      if (auth?.currentUser?.email === 'farelalghozali46@gmail.com') {
        try {
          await seedDatabaseIfEmpty();
          const freshSnap = await getDocs(certsRef);
          return freshSnap.docs.map(doc => doc.data() as Certificate);
        } catch (seedErr) {
          console.warn('Seeding failed, returning default local certificates', seedErr);
        }
      }
      return certificatesData;
    }
    return certsSnap.docs.map(doc => doc.data() as Certificate);
  } catch (error) {
    console.warn('Failed to fetch certificates from Firestore, using local fallback:', error);
    return certificatesData;
  }
}

export async function saveCertificate(cert: Certificate): Promise<void> {
  if (!db) return;
  const path = `certificates/${cert.id}`;
  try {
    const docRef = doc(db, 'certificates', cert.id);
    await setDoc(docRef, cert);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function removeCertificate(id: string): Promise<void> {
  if (!db) return;
  const path = `certificates/${id}`;
  try {
    const docRef = doc(db, 'certificates', id);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// === Skills Service ===
export async function getSkills(): Promise<Skill[]> {
  if (!db) return skillsData;
  const path = 'skills';
  try {
    const skillsRef = collection(db, path);
    const skillsSnap = await getDocs(skillsRef);
    if (skillsSnap.empty) {
      if (auth?.currentUser?.email === 'farelalghozali46@gmail.com') {
        try {
          await seedDatabaseIfEmpty();
          const freshSnap = await getDocs(skillsRef);
          return freshSnap.docs.map(doc => doc.data() as Skill);
        } catch (seedErr) {
          console.warn('Seeding failed, returning default local skills', seedErr);
        }
      }
      return skillsData;
    }
    return skillsSnap.docs.map(doc => doc.data() as Skill);
  } catch (error) {
    console.warn('Failed to fetch skills from Firestore, using local fallback:', error);
    return skillsData;
  }
}

export async function saveSkill(skill: Skill, originalName?: string): Promise<void> {
  if (!db) return;
  const newId = skill.name.replace(/[^a-zA-Z0-9]/g, '_');
  const path = `skills/${newId}`;
  try {
    if (originalName && originalName !== skill.name) {
      const oldId = originalName.replace(/[^a-zA-Z0-9]/g, '_');
      await deleteDoc(doc(db, 'skills', oldId));
    }
    await setDoc(doc(db, 'skills', newId), skill);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function removeSkill(name: string): Promise<void> {
  if (!db) return;
  const skillId = name.replace(/[^a-zA-Z0-9]/g, '_');
  const path = `skills/${skillId}`;
  try {
    const docRef = doc(db, 'skills', skillId);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// === Projects Service ===
export async function getProjects(): Promise<Project[]> {
  if (!db) return projectsData;
  const path = 'projects';
  try {
    const projectsRef = collection(db, path);
    const projectsSnap = await getDocs(projectsRef);
    if (projectsSnap.empty) {
      if (auth?.currentUser?.email === 'farelalghozali46@gmail.com') {
        try {
          await seedDatabaseIfEmpty();
          const freshSnap = await getDocs(projectsRef);
          return freshSnap.docs.map(doc => doc.data() as Project);
        } catch (seedErr) {
          console.warn('Seeding failed, returning default local projects', seedErr);
        }
      }
      return projectsData;
    }
    return projectsSnap.docs.map(doc => doc.data() as Project);
  } catch (error) {
    console.warn('Failed to fetch projects from Firestore, using local fallback:', error);
    return projectsData;
  }
}

export async function saveProject(project: Project): Promise<void> {
  if (!db) return;
  const path = `projects/${project.id}`;
  try {
    const docRef = doc(db, 'projects', project.id);
    await setDoc(docRef, project);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function removeProject(id: string): Promise<void> {
  if (!db) return;
  const path = `projects/${id}`;
  try {
    const docRef = doc(db, 'projects', id);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// === Profile Service ===
export async function getProfile(): Promise<Profile> {
  if (!db) return profileData;
  const path = 'profile/main';
  try {
    const docRef = doc(db, 'profile', 'main');
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) {
      if (auth?.currentUser?.email === 'farelalghozali46@gmail.com') {
        try {
          await seedDatabaseIfEmpty();
          const freshSnap = await getDoc(docRef);
          if (freshSnap.exists()) {
            return freshSnap.data() as Profile;
          }
        } catch (seedErr) {
          console.warn('Seeding failed, returning default local profile', seedErr);
        }
      }
      return profileData;
    }
    return docSnap.data() as Profile;
  } catch (error) {
    console.warn('Failed to fetch profile from Firestore, using local fallback:', error);
    return profileData;
  }
}

export async function saveProfile(profile: Profile): Promise<void> {
  if (!db) return;
  const path = 'profile/main';
  try {
    const docRef = doc(db, 'profile', 'main');
    await setDoc(docRef, profile);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

