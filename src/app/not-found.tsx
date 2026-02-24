"use client"
import { AlertTriangleIcon, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function NotFound() {
  
  const router = useRouter()
  
  return (
    <div className="w-full h-screen items-center justify-center flex">
      <div className="flex items-center gap-2">
        <AlertTriangleIcon className="text-red-400 text-2xl" size={180} />
        <div>
          <h1 className="text-gray-950 text-7xl font-black">404</h1>
          <h2 className="text-gray-800 text-2xl font-bold">
            Opps! Página não encontrada
          </h2>
          <button className="text-gray-900 flex items-center gap-1.5" onClick={()=> router.back()}>
            <ArrowLeft size={14} /> Voltar
          </button>
        </div>
      </div>
    </div>
  );
}
