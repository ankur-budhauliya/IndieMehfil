export type UserRole = "LISTENER" | "ARTIST" | "HOST" | "ADMIN";

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  preferredCity?: string;
  avatarUrl?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
  tokenType: "Bearer";
  expiresInSeconds: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  preferredCity?: string;
}

export interface AuthSessionResponse {
  user: AuthUser;
  tokens: AuthTokens;
}
