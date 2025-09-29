const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8001";

export interface User {
  id: number;
  username: string;
  fname: string;
  lname: string;
  phone?: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  refresh_token: string;
  role_id: number;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface SignupData {
  fname: string;
  lname: string;
  username: string;
  password: string;
  phone: string;
}

export class AuthService {
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const formData = new FormData();
    formData.append("username", credentials.username);
    formData.append("password", credentials.password);
    formData.append("grant_type", "password");

    const response = await fetch(`${API_BASE_URL}/token`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Login failed");
    }

    return response.json();
  }

  static async signup(data: SignupData): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/singup/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Signup failed");
    }
  }

  static async getCurrentUser(token: string): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/users/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to get user info");
    }

    return response.json();
  }

  static async refreshToken(refreshToken: string): Promise<AuthResponse> {
    const response = await fetch(
      `${API_BASE_URL}/refresh-token?refresh_token=${refreshToken}`,
      {
        method: "POST",
      }
    );

    if (!response.ok) {
      throw new Error("Token refresh failed");
    }

    return response.json();
  }
}
