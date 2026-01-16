import { auth, signInWithPopup, googleProvider, signOut } from '../firebase';

class FirebaseAuthService {
  // Sign in with Google
  async signInWithGoogle() {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      if (user) {
        // Get ID token for backend authentication
        const idToken = await user.getIdToken();
        
        // Send token to backend for verification
        const response = await fetch('/api/auth/firebase', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            idToken,
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL
          })
        });
        
        if (response.ok) {
          const data = await response.json();
          
          // Store authentication data
          localStorage.setItem('token', data.token);
          localStorage.setItem('user', JSON.stringify({
            username: user.email,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            uid: user.uid
          }));
          
          return {
            success: true,
            user: {
              username: user.email,
              email: user.email,
              displayName: user.displayName,
              photoURL: user.photoURL,
              uid: user.uid
            }
          };
        } else {
          throw new Error('Backend authentication failed');
        }
      }
      
      return { success: false };
    } catch (error) {
      console.error('Google sign in error:', error);
      return { 
        success: false, 
        error: error.message || 'Failed to sign in with Google' 
      };
    }
  }

  // Sign out
  async signOut() {
    try {
      await signOut(auth);
      
      // Clear local storage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('username');
      
      return { success: true };
    } catch (error) {
      console.error('Sign out error:', error);
      return { 
        success: false, 
        error: error.message || 'Failed to sign out' 
      };
    }
  }

  // Get current user
  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch (error) {
        console.error('Error parsing user data:', error);
        return null;
      }
    }
    return null;
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!localStorage.getItem('token') && !!this.getCurrentUser();
  }
}

export default new FirebaseAuthService();