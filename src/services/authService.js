// Authentication service - Handles login and registration logic
import { apiData } from './api';

export const authService = {
  login: (users, { email, password }) => {
    // Check admin credentials first
    if (
      email === apiData.adminCredentials.email &&
      password === apiData.adminCredentials.password
    ) {
      return {
        ok: true,
        user: { name: apiData.adminCredentials.name, email, role: apiData.adminCredentials.role },
      };
    }

    // Check user database
    const matchedUser = users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password,
    );

    if (!matchedUser) {
      return { ok: false, message: 'Invalid email or password.' };
    }

    return {
      ok: true,
      user: { ...matchedUser },
    };
  },

  register: (users, { name, gender, mobile, email, fullAddress, password }) => {
    const existingUser = users.some((user) => user.email.toLowerCase() === email.toLowerCase());
    const existingAdmin = email.toLowerCase() === apiData.adminCredentials.email;

    if (existingUser || existingAdmin) {
      return { ok: false, message: 'This email is already in use.' };
    }

    const newUser = {
      name,
      gender,
      mobile,
      email,
      fullAddress,
      password,
      role: 'user',
    };
    return { ok: true, user: newUser, message: 'User registered successfully.' };
  },
};
