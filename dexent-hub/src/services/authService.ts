import api from "./api";

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export interface UserData {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role: string;
  token?: string;
  createdAt?: string;
}

export interface UpdateProfileData {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  password?: string;
}

export const authService = {
  login: async (data: LoginData): Promise<UserData> => {
    const res = await api.post("/auth/login", data);
    const user = res.data.data;
    localStorage.setItem("token", user.token);
    localStorage.setItem("user", JSON.stringify(user));
    return user;
  },

  register: async (data: RegisterData): Promise<UserData> => {
    const res = await api.post("/auth/register", data);
    const user = res.data.data;
    localStorage.setItem("token", user.token);
    localStorage.setItem("user", JSON.stringify(user));
    return user;
  },

  getMe: async (): Promise<UserData> => {
    const res = await api.get("/auth/me");
    return res.data.data;
  },

  updateProfile: async (data: UpdateProfileData): Promise<UserData> => {
    const res = await api.put("/auth/profile", data);
    return res.data.data;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  getCurrentUser: (): UserData | null => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },

  getToken: (): string | null => {
    return localStorage.getItem("token");
  },

  isLoggedIn: (): boolean => {
    return !!localStorage.getItem("token");
  },
};
