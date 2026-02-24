"use client";

import { useAuth } from "@/context/auth-context";
import { LogOut } from "lucide-react";

interface PerfilModalProps {
  name: string | undefined;
  email: string | undefined;
}

export function PerfilModal({ email, name }: PerfilModalProps) {
  const { logout } = useAuth();

  return (
    <div className="absolute top-20 right-20 bg-white p-5 rounded-md w-80 shadow-lg">
      <h1 className="font-bold mb-5 text-xl">Perfil</h1>
      <div className="w-full flex items-center justify-between">
        <div>
          <h1 className="font-bold">{name}</h1>
          <p className="text-gray-500">{email}</p>
        </div>
        <button onClick={logout}>
          <LogOut size={24} />
        </button>
      </div>
    </div>
  );
}
