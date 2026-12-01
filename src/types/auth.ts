export type Permissao = "ADMIN" | "ALUNO" | "TECNICO" | "ASSISTENTE" | "ALUNO_ADMIN";

export interface User {
  id: number;
  email: string;
  matricula?: string;
  permissao: Permissao;
}

export interface LoginResponse {
  success: boolean;
  token: string;
  user: User;
  message?: string;
}

export interface RegisterResponse {
  message: string;
  success: boolean;
  data?: {
    id: number;
    authId: number;
    nome: string;
    matricula: string;
    email: string;
    permissao: string;
    token: string;
  };
}

export interface ForgotPasswordResponse {
  message: string;
  success: boolean;
}

export interface ResetPasswordResponse {
  message: string;
  success: boolean;
}
