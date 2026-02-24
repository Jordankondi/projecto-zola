"use client";
import { Header } from "@/components/header";
import { useAuth } from "@/context/auth-context";
import { createUsers, getUsers } from "@/utils/functions-api";
import { Token } from "@/utils/token";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { UserRole, Usuario } from "../../../@types/user";

export default function RegistarPage() {
  const { usuario, setUsuario } = useAuth();
  const router = useRouter();
  const [role, setRole] = useState<UserRole>("inquilino");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [aceitoTermos, setAceitoTermos] = useState(false);

  useEffect(() => {
    if (usuario !== undefined && usuario.role == "inquilino") {
      router.replace("/inquilino");
    } else if (usuario !== undefined && usuario.role == "proprietario") {
      router.replace("proprietario");
    }
  }, [router]);

  function registarUsuario() {
    const response = getUsers();
    const usuarios = response ?? [];

    const emailDosUsuariosDB = usuarios.map(
      (usuario: Usuario) => usuario.email,
    );

    if (emailDosUsuariosDB.includes(email)) {
      alert("Usuário já existe no sistema!");
      return;
    }

    const token = Token();
    const data = createUsers({ nome, email, role, senha, token });
    setUsuario(data.loginUsercreated?.user);

    if (data?.loginUsercreated?.user.role === "inquilino") {
      router.replace("/inquilino");
    } else {
      router.replace("/proprietario");
    }
  }

  return (
    <>
      <Header />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center">
            <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
              <h1 className="text-2xl font-bold text-neutral-900">
                Criar conta
              </h1>
              <p className="mt-2 text-neutral-600">
                Regista-te como proprietário para publicar imóveis ou como
                inquilino para pesquisar e arrendar. A conta é gratuita.
              </p>

              <form
                className="mt-8 space-y-6"
                onSubmit={(e) => e.preventDefault()}
              >
                <div>
                  <label
                    htmlFor="tipo"
                    className="block text-sm font-medium text-neutral-700"
                  >
                    Tipo de conta
                  </label>
                  <select
                    value={role}
                    id="tipo"
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900"
                  >
                    <option value="inquilino">
                      Inquilino — quero arrendar
                    </option>
                    <option value="proprietario">
                      Proprietário — quero publicar imóveis
                    </option>
                  </select>
                  <p className="mt-1 text-xs text-neutral-500">
                    Podes alterar mais tarde na área de conta.
                  </p>
                </div>
                <div>
                  <label
                    htmlFor="nome"
                    className="block text-sm font-medium text-neutral-700"
                  >
                    Nome completo
                  </label>
                  <input
                    id="nome"
                    type="text"
                    onChange={(e) => setNome(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
                    placeholder="O teu nome"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-neutral-700"
                  >
                    Email
                  </label>
                  (error)
                  <input
                    id="email"
                    type="email"
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
                    placeholder="email@exemplo.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-neutral-700"
                  >
                    Palavra-passe
                  </label>
                  <input
                    id="password"
                    type="password"
                    onChange={(e) => setSenha(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
                    placeholder="Mín. 8 caracteres"
                  />
                  <p className="mt-1 text-xs text-neutral-500">
                    Deve ter pelo menos 8 caracteres. Recomendamos letras,
                    números e um símbolo.
                  </p>
                </div>
                <label className="flex cursor-pointer items-start gap-3 text-sm text-neutral-600">
                  <input
                    type="checkbox"
                    className="mt-1 rounded"
                    checked={aceitoTermos}
                    onChange={() => setAceitoTermos(!aceitoTermos)}
                  />
                  <span>
                    Li e aceito os{" "}
                    <Link href="#" className="text-emerald-600 hover:underline">
                      Termos e Condições
                    </Link>{" "}
                    e a{" "}
                    <Link href="#" className="text-emerald-600 hover:underline">
                      Política de Privacidade
                    </Link>
                    .
                  </span>
                </label>
                <button
                  type="submit"
                  disabled={!aceitoTermos}
                  onClick={registarUsuario}
                  className="w-full rounded-lg bg-emerald-600 py-3 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-60"
                >
                  Criar conta
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-neutral-600">
                Já tens conta?{" "}
                <Link
                  href="/entrar"
                  className="font-medium text-emerald-600 hover:underline"
                >
                  Entrar
                </Link>
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h2 className="text-xl font-semibold text-neutral-900">
              O que podes fazer com a tua conta
            </h2>
            <div className="mt-6 space-y-8">
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-5">
                <h3 className="font-medium text-neutral-900">Como inquilino</h3>
                <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                  <li>• Pesquisar e filtrar imóveis por localização e preço</li>
                  <li>• Guardar favoritos e comparar imóveis</li>
                  <li>• Contactar proprietários pela plataforma</li>
                  <li>• Pedir visitas e formalizar arrendamentos</li>
                  <li>• Pagar a renda e receber recibos na área de conta</li>
                  <li>• Aceder ao contrato e histórico de pagamentos</li>
                </ul>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-5">
                <h3 className="font-medium text-neutral-900">
                  Como proprietário
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                  <li>• Publicar um ou vários imóveis com fotos e descrição</li>
                  <li>
                    • Receber e gerir pedidos de contacto na área de conta
                  </li>
                  <li>
                    • Formalizar contratos e receber a renda pela plataforma
                  </li>
                  <li>
                    • Emitir recibos e consultar histórico de arrendamentos
                  </li>
                  <li>• A plataforma cobra uma pequena taxa sobre a renda</li>
                </ul>
              </div>
            </div>
            <p className="mt-6 text-sm text-neutral-500">
              A criação de conta é gratuita. Só pagas quando formalizas um
              arrendamento (a plataforma cobra uma percentagem sobre o valor da
              renda no momento do pagamento).
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
