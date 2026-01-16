export interface User {
  username: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  uid: string;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  error?: string;
}

export default class FirebaseAuthService {
  signInWithGoogle(): Promise<AuthResponse>;
  signOut(): Promise<{ success: boolean; error?: string }>;
  getCurrentUser(): User | null;
  isAuthenticated(): boolean;
}