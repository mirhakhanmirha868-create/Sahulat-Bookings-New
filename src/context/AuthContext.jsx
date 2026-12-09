
import {
    createContext,
    useContext,
    useEffect,
    useState,
  } from 'react';
  
  import { supabase } from '../supabaseClient';
  
  const AuthContext = createContext();
  
  export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
  
    // Get user profile from Supabase
    const getUserProfile = async (authUser) => {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, email, role')
        .eq('id', authUser.id)
        .single();
  
      if (error) {
        console.error('Profile error:', error.message);
        return null;
      }
  
      return {
        id: data.id,
        name: data.full_name,
        email: data.email,
        role: data.role,
      };
    };
  
    // Restore existing session
    useEffect(() => {
      let mounted = true;
  
      const restoreSession = async () => {
        const { data, error } = await supabase.auth.getSession();
  
        if (error) {
          console.error(error.message);
          return;
        }
  
        if (data.session?.user) {
          const userData = await getUserProfile(data.session.user);
  
          if (mounted) {
            setUser(userData);
          }
        }
      };
  
      restoreSession();
  
      // Listen for logout and other auth changes
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((event) => {
        if (event === 'SIGNED_OUT') {
          setUser(null);
        }
      });
  
      return () => {
        mounted = false;
        subscription.unsubscribe();
      };
    }, []);
  
    // Login Function
    const login = async (email, password, role) => {
      if (!email || !password || !role) {
        return {
          success: false,
          message: 'Please fill all fields.',
        };
      }
  
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
  
      if (error) {
        return {
          success: false,
          message: error.message,
        };
      }
  
      const userData = await getUserProfile(data.user);
  
      if (!userData) {
        await supabase.auth.signOut();
  
        return {
          success: false,
          message: 'User profile not found. Please contact support.',
        };
      }
  
      if (userData.role !== role) {
        await supabase.auth.signOut();
  
        return {
          success: false,
          message: `This account is registered as ${userData.role}. Please select the correct role.`,
        };
      }
  
      setUser(userData);
  
      return { success: true };
    };
  
    // Signup Function
    const signup = async (name, email, password, role) => {
      if (!name || !email || !password || !role) {
        return {
          success: false,
          message: 'Please fill all fields.',
        };
      }
  
      if (password.length < 6) {
        return {
          success: false,
          message: 'Password must be at least 6 characters.',
        };
      }
  
      if (!['customer', 'provider'].includes(role)) {
        return {
          success: false,
          message: 'Invalid account role.',
        };
      }
  
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
            role: role,
          },
        },
      });
  
      if (error) {
        return {
          success: false,
          message: error.message,
        };
      }
  
      // Email confirmation may be required
      if (!data.session) {
        return {
          success: true,
          requiresEmailConfirmation: true,
          message: 'Please check your email and confirm your account.',
        };
      }
  
      const userData = await getUserProfile(data.user);
  
      if (!userData) {
        await supabase.auth.signOut();
  
        return {
          success: false,
          message: 'Account created, but profile could not be loaded.',
        };
      }
  
      setUser(userData);
  
      return { success: true };
    };
  
    // Logout Function
    const logout = async () => {
      const { error } = await supabase.auth.signOut();
  
      if (error) {
        return {
          success: false,
          message: error.message,
        };
      }
  
      setUser(null);
  
      return { success: true };
    };
  
    return (
      <AuthContext.Provider
        value={{
          user,
          login,
          signup,
          logout,
          isAuthenticated: Boolean(user),
        }}
      >
        {children}
      </AuthContext.Provider>
    );
  }
  
  // Custom Hook
  export function useAuth() {
    return useContext(AuthContext);
  }
  