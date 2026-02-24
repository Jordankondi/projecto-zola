export type UserRole = "inquilino" | "proprietario"

export type Usuario = {
  nome: string;
  email: string;
  role: UserRole
  senha: string,
  token: string
};