import { LoginData, RegisterData } from "@/types/auth";

const USERS_KEY = "floret_users";

export interface User {
  id: string;
  name: string;
  email: string;
}

export function registerUser(data: RegisterData) {
  const users = JSON.parse(
    localStorage.getItem(USERS_KEY) || "[]"
  );

  const exists = users.find(
    (user: any) => user.email === data.email
  );

  if (exists) {
    throw new Error("Email already registered.");
  }

  const newUser = {
    id: Date.now().toString(),
    name: data.name,
    email: data.email,
    password: data.password,
  };

  users.push(newUser);

  localStorage.setItem(
    USERS_KEY,
    JSON.stringify(users)
  );

  return newUser;
}

export function loginUser(data: LoginData) {
  const users = JSON.parse(
    localStorage.getItem(USERS_KEY) || "[]"
  );

  const user = users.find(
    (item: any) =>
      item.email === data.email &&
      item.password === data.password
  );

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  return user;
}