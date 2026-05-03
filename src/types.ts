export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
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

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  priceUnit: 'year' | 'month';
  location: string;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  images: string[];
  ownerId: string;
  phone: string;
  status: 'available' | 'rented';
  createdAt: any;
  updatedAt: any;
}

export interface UserProfile {
  userId: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  phone?: string;
  createdAt: any;
  updatedAt: any;
}
