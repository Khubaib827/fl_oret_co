"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

interface StoredUser extends User {
  password: string;
}

interface AuthContextType {
  user: User | null;

  isAuthenticated: boolean;

  loading: boolean;

  login: (
    email: string,
    password: string
  ) => boolean;

  register: (
    name: string,
    email: string,
    password: string
  ) => boolean;

  logout: () => void;
}

const AuthContext = createContext<
  AuthContextType | undefined
>(undefined);

/*
 * Generate a unique user ID.
 *
 * This does not depend on crypto.randomUUID(),
 * which may not be available in some browser
 * or development environments.
 */
function generateUserId(): string {
  return (
    "user-" +
    Date.now().toString(36) +
    "-" +
    Math.random()
      .toString(36)
      .substring(2, 10)
  );
}

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] =
    useState<User | null>(null);

  const [loading, setLoading] =
    useState(true);

  /*
   * Load logged-in user
   */
  useEffect(() => {
    try {
      const savedUser =
        localStorage.getItem(
          "floret_user"
        );

      if (savedUser) {
        const parsedUser =
          JSON.parse(savedUser);

        /*
         * Support older users that were
         * created before createdAt existed.
         */
        const normalizedUser: User = {
          id: parsedUser.id,
          name: parsedUser.name,
          email: parsedUser.email,
          createdAt:
            parsedUser.createdAt ||
            new Date().toISOString(),
        };

        if (
          normalizedUser.id &&
          normalizedUser.name &&
          normalizedUser.email
        ) {
          setUser(normalizedUser);

          /*
           * Save the normalized user so
           * older accounts are upgraded.
           */
          localStorage.setItem(
            "floret_user",
            JSON.stringify(
              normalizedUser
            )
          );
        }
      }
    } catch (error) {
      console.error(
        "Failed to load authenticated user:",
        error
      );

      localStorage.removeItem(
        "floret_user"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  /*
   * Login
   */
  const login = (
    email: string,
    password: string
  ): boolean => {
    if (
      !email.trim() ||
      !password.trim()
    ) {
      return false;
    }

    try {
      const savedUsers =
        localStorage.getItem(
          "floret_users"
        );

      const users: StoredUser[] =
        savedUsers
          ? JSON.parse(savedUsers)
          : [];

      const existingUser =
        users.find(
          (item) =>
            item.email
              .toLowerCase() ===
              email
                .trim()
                .toLowerCase() &&
            item.password === password
        );

      if (!existingUser) {
        return false;
      }

      /*
       * Support older accounts that
       * don't have createdAt yet.
       */
      const createdAt =
        existingUser.createdAt ||
        new Date().toISOString();

      const loggedInUser: User = {
        id: existingUser.id,
        name: existingUser.name,
        email: existingUser.email,
        createdAt,
      };

      /*
       * Update the stored user record
       * if createdAt was missing.
       */
      const updatedUsers =
        users.map((item) =>
          item.id === existingUser.id
            ? {
                ...item,
                createdAt,
              }
            : item
        );

      localStorage.setItem(
        "floret_users",
        JSON.stringify(updatedUsers)
      );

      localStorage.setItem(
        "floret_user",
        JSON.stringify(
          loggedInUser
        )
      );

      setUser(loggedInUser);

      return true;
    } catch (error) {
      console.error(
        "Login failed:",
        error
      );

      return false;
    }
  };

  /*
   * Register new user
   */
  const register = (
    name: string,
    email: string,
    password: string
  ): boolean => {
    if (
      !name.trim() ||
      !email.trim() ||
      !password.trim()
    ) {
      return false;
    }

    try {
      const savedUsers =
        localStorage.getItem(
          "floret_users"
        );

      const users: StoredUser[] =
        savedUsers
          ? JSON.parse(savedUsers)
          : [];

      const normalizedEmail =
        email.trim().toLowerCase();

      const emailExists =
        users.some(
          (item) =>
            item.email
              .toLowerCase() ===
            normalizedEmail
        );

      if (emailExists) {
        return false;
      }

      const createdAt =
        new Date().toISOString();

      const newUser: StoredUser = {
        id: generateUserId(),
        name: name.trim(),
        email: email.trim(),
        password,
        createdAt,
      };

      users.push(newUser);

      localStorage.setItem(
        "floret_users",
        JSON.stringify(users)
      );

      /*
       * Automatically log the user in
       * after successful registration.
       */
      const loggedInUser: User = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        createdAt: newUser.createdAt,
      };

      localStorage.setItem(
        "floret_user",
        JSON.stringify(
          loggedInUser
        )
      );

      setUser(loggedInUser);

      return true;
    } catch (error) {
      console.error(
        "Registration failed:",
        error
      );

      return false;
    }
  };

  /*
   * Logout
   */
  const logout = () => {
    localStorage.removeItem(
      "floret_user"
    );

    setUser(null);
  };

  const isAuthenticated =
    user !== null;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context =
    useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuthContext must be used inside AuthProvider"
    );
  }

  return context;
}

export default AuthContext;