"use client";
import { AuthUserLogedKey } from "@/constants/app";
import { getUserByToken } from "@/utils/functions-api";

import { useRouter } from "next/navigation";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { Usuario } from "../../@types/user";

interface AuthContextData {
  usuario: Usuario | undefined;
  setUsuario: (usuario: Usuario | undefined) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | undefined>(undefined);
  const router = useRouter()

  function logout() {
    localStorage.removeItem(AuthUserLogedKey);
    setUsuario(undefined);
    router.replace("/entrar")
  }

  useEffect(() => {
    function checkLogin() {
      const storageData = localStorage.getItem(AuthUserLogedKey);

      if (storageData) {
        try {
          const parsedData = JSON.parse(storageData);
          const token = parsedData.token;

          const session = getUserByToken({ token });

          setUsuario(session);
        } catch (error) {
          console.log("Erro ao carregar sessão:", error);
        }
      }
    }

    checkLogin();
  }, []);

  return (
    <AuthContext.Provider value={{ usuario, setUsuario, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("UseAuth deve ser usado apenas dentro de um AuthProvider!");
  }

  return context;
}
