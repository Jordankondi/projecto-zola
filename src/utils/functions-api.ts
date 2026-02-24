import { AuthUserKey, AuthUserLogedKey } from "@/constants/app";
import { UserRole, Usuario } from "../../@types/user";
import { users } from "./../constants/app";

export function getUsers() {
  const data = localStorage.getItem(AuthUserKey);
  if (!data) return;

  try {
    return JSON.parse(data) as Usuario[];
  } catch {
    return [];
  }
}

export function verifyUsersDB({
  email,
  senha,
}: {
  email: string;
  senha: string;
}) {
  const users = getUsers();
  const response = users?.find(
    (user) => user.email === email && user.senha === senha,
  );

  return response;
}

export function createUsers({
  nome,
  email,
  senha,
  role,
  token,
}: {
  nome: string;
  email: string;
  senha: string;
  role: UserRole;
  token: string;
}) {
  const data = { nome, email, senha, role, token };
  users.push(data);
  localStorage.setItem(AuthUserKey, JSON.stringify(users));

  const loginUsercreated = loginUser({ email, senha, token });
  return { loginUsercreated };
}

export function loginUser({
  email,
  senha,
  token,
}: {
  email: string;
  senha: string;
  token: string;
}) {
  const tokenUser = { token };

  localStorage.setItem(AuthUserLogedKey, JSON.stringify(tokenUser));

  const user = verifyUsersDB({ email, senha });

  if (!user) {
    return undefined;
  }

  return { user };
}

export function getUserByToken({ token }: { token: string }) {
  const users = getUsers();

  const response = users?.find((user) => user.token === token);

  return response;
}
