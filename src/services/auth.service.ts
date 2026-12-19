import { envConfig } from "@/config/env";
import type {
  AuthSessionResponse,
  AuthUser,
  LoginRequest,
  RegisterRequest,
} from "@/types";
import { httpClient } from "./http-client";

const JWT_STORAGE_KEY = "indiemehfil_jwt_token";
const USER_STORAGE_KEY = "indiemehfil_auth_user";

function persistSession(session: AuthSessionResponse): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(JWT_STORAGE_KEY, session.tokens.accessToken);
    window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(session.user));
  } catch {
    // Ignore storage quota restrictions
  }
}

export const authService = {
  async login(payload: LoginRequest): Promise<AuthSessionResponse> {
    if (!envConfig.useMockData) {
      const session = await httpClient.post<AuthSessionResponse>(
        "/auth/login",
        payload
      );
      persistSession(session);
      return session;
    }

    const mockSession: AuthSessionResponse = {
      user: {
        id: "usr-demo-01",
        fullName: "Aarav Kapoor",
        email: payload.email,
        role: "LISTENER",
        preferredCity: "mumbai",
      },
      tokens: {
        accessToken: "mock.jwt.token.indiemehfil",
        tokenType: "Bearer",
        expiresInSeconds: 3600,
      },
    };
    persistSession(mockSession);
    return mockSession;
  },

  async register(payload: RegisterRequest): Promise<AuthSessionResponse> {
    if (!envConfig.useMockData) {
      const session = await httpClient.post<AuthSessionResponse>(
        "/auth/register",
        payload
      );
      persistSession(session);
      return session;
    }

    const mockSession: AuthSessionResponse = {
      user: {
        id: "usr-demo-new",
        fullName: payload.fullName,
        email: payload.email,
        role: "LISTENER",
        preferredCity: payload.preferredCity ?? "mumbai",
      },
      tokens: {
        accessToken: "mock.jwt.token.indiemehfil",
        tokenType: "Bearer",
        expiresInSeconds: 3600,
      },
    };
    persistSession(mockSession);
    return mockSession;
  },

  async getCurrentUser(): Promise<AuthUser | null> {
    if (!envConfig.useMockData) {
      return httpClient.get<AuthUser>("/auth/me", { requiresAuth: true });
    }

    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(USER_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  },

  logout(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(JWT_STORAGE_KEY);
      window.localStorage.removeItem(USER_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  },
};
