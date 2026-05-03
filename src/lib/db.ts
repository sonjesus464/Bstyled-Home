import { collection, doc, getDocs, getDoc, setDoc, updateDoc, deleteDoc, query, where, orderBy, onSnapshot, serverTimestamp, DocumentData, QuerySnapshot } from "firebase/firestore";
import { db, auth } from "./firebase";
import { OperationType, FirestoreErrorInfo, Property } from "../types";

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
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

// Subscribe to public properties
export function subscribeToProperties(callback: (properties: Property[]) => void) {
  const path = 'properties';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot: QuerySnapshot<DocumentData>) => {
    const properties = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Property));
    callback(properties);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, path);
  });
}

// Add a property
export async function addProperty(data: Omit<Property, "id" | "createdAt" | "updatedAt">) {
  const pathForWrite = 'properties';
  try {
    const docRef = doc(collection(db, pathForWrite));
    await setDoc(docRef, {
      ...data,
      id: docRef.id,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, pathForWrite);
  }
}

// Custom hook to fetch a property
export async function getPropertyDetails(propertyId: string) {
  const path = `properties/${propertyId}`;
  try {
    const snap = await getDoc(doc(db, path));
    if (snap.exists()) {
      return snap.data() as Property;
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

// User role fetching logic (to check if admin)
export async function checkAdminStatus(uid: string) {
  const path = `admins/${uid}`;
  try {
    const snap = await getDoc(doc(db, path));
    return snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return false;
  }
}
