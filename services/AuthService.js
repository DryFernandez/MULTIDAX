import AsyncStorage from '@react-native-async-storage/async-storage';

class AuthService {
  // Simulate user database (in real app, this would be a backend API)
  static users = [];

  // Validation helpers
  static validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static validatePassword(password) {
    // Password must be at least 6 characters long
    return password.length >= 6;
  }

  // Register user
  static async register(userData) {
    try {
      const { name, email, password, confirmPassword } = userData;

      // Validation
      if (!name || name.trim().length < 2) {
        throw new Error('Name must be at least 2 characters long');
      }

      if (!this.validateEmail(email)) {
        throw new Error('Please enter a valid email address');
      }

      if (!this.validatePassword(password)) {
        throw new Error('Password must be at least 6 characters long');
      }

      if (password !== confirmPassword) {
        throw new Error('Passwords do not match');
      }

      // Check if user already exists
      const existingUser = this.users.find(user => user.email === email);
      if (existingUser) {
        throw new Error('User with this email already exists');
      }

      // Create new user
      const newUser = {
        id: Date.now().toString(),
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password, // In real app, this should be hashed
        createdAt: new Date().toISOString()
      };

      this.users.push(newUser);

      // Store user in AsyncStorage (simulate successful registration)
      await AsyncStorage.setItem('user', JSON.stringify({
        id: newUser.id,
        name: newUser.name,
        email: newUser.email
      }));

      return {
        success: true,
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Login user
  static async login(credentials) {
    try {
      const { email, password } = credentials;

      // Validation
      if (!email || !password) {
        throw new Error('Email and password are required');
      }

      if (!this.validateEmail(email)) {
        throw new Error('Please enter a valid email address');
      }

      // Find user
      const user = this.users.find(
        u => u.email === email.toLowerCase().trim() && u.password === password
      );

      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Store user in AsyncStorage
      await AsyncStorage.setItem('user', JSON.stringify({
        id: user.id,
        name: user.name,
        email: user.email
      }));

      return {
        success: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Logout user
  static async logout() {
    try {
      await AsyncStorage.removeItem('user');
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to logout'
      };
    }
  }

  // Check if user is logged in
  static async isLoggedIn() {
    try {
      const user = await AsyncStorage.getItem('user');
      return user !== null;
    } catch (error) {
      return false;
    }
  }

  // Get current user
  static async getCurrentUser() {
    try {
      const user = await AsyncStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    } catch (error) {
      return null;
    }
  }
}

export default AuthService;
