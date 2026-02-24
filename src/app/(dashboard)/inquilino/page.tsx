"use client";

import { Modal } from "@/components/modal";
import {
  arrendamentoAtivo,
  avisos,
  documentos,
  manutencao,
  mensagens,
  pagamentosHistorico,
  userData,
} from "@/constants/app";
import { useAuth } from "@/context/auth-context";
import {
  AlertCircle,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  CreditCard,
  Download,
  Droplet,
  FileCheck,
  FileText,
  Home,
  LogOut,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Search,
  Shield,
  Wrench,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardClientePage() {
  const [modal, setModal] = useState(false);
  const { logout, usuario } = useAuth();
  const router = useRouter();
  function closeModalFn() {
    setModal(false);
  }

  useEffect(() => {
    if (!usuario) {
      router.replace("/entrar");
    }

    if (modal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [modal]);

  return (
    <div className="min-h-screen bg-neutral-50 relative">
      <div className="border-b border-neutral-200 bg-white shadow-sm">
        <div className="mx-15 **: px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-xl font-bold text-neutral-900 sm:text-2xl">
                  Painel do Cliente
                </h1>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  Ativo
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-neutral-500">
                <span className="flex items-center gap-1">
                  <MapPin size={14} />
                  {userData.localizacao}
                </span>
                <span>•</span>
                <span>{userData.nome}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/suporte"
                className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
              >
                <Phone size={16} />
                Suporte
              </Link>
              <Link
                href="/imoveis"
                className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700"
              >
                <Search size={16} />
                Procurar imóveis
              </Link>
              <button
                onClick={logout}
                className="bg-gray-100 size-9 rounded-md items-center justify-center flex hover:cursor-pointer hover:bg-gray-200 duration-200 transition-all"
              >
                <LogOut size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-15 px-4 py-6 sm:px-6">
        {avisos.length > 0 && (
          <div className="mb-6 space-y-3">
            {avisos.map((aviso, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500">
                  <AlertCircle size={20} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-neutral-900">
                    {aviso.titulo}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-600">
                    {aviso.descricao}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
          <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50">
                <Home size={20} className="text-emerald-600" />
              </div>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                Ativo
              </span>
            </div>
            <p className="text-2xl font-bold text-neutral-900">
              {(arrendamentoAtivo.valorMensal / 1000).toFixed(0)}K Kz
            </p>
            <p className="mt-1 text-sm font-medium text-neutral-600">
              Valor mensal
            </p>
            <p className="mt-2 text-xs text-neutral-400">
              Apartamento T3 - Talatona
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50">
                <Calendar size={20} className="text-amber-600" />
              </div>
              <Clock size={16} className="text-amber-500" />
            </div>
            <p className="text-2xl font-bold text-neutral-900">
              {arrendamentoAtivo.proximoPagamento}
            </p>
            <p className="mt-1 text-sm font-medium text-neutral-600">
              Próximo pagamento
            </p>
            <p className="mt-2 text-xs text-neutral-400">
              {(arrendamentoAtivo.valorProximo / 1000).toFixed(0)}K Kz
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                <FileText size={20} className="text-blue-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-neutral-900">
              {documentos.length}
            </p>
            <p className="mt-1 text-sm font-medium text-neutral-600">
              Documentos
            </p>
            <p className="mt-2 text-xs text-neutral-400">
              Contrato, BI, Comprovativos
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50">
                <MessageSquare size={20} className="text-purple-600" />
              </div>
              {mensagens.filter((m) => !m.lida).length > 0 && (
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                  {mensagens.filter((m) => !m.lida).length}
                </div>
              )}
            </div>
            <p className="text-2xl font-bold text-neutral-900">
              {mensagens.length}
            </p>
            <p className="mt-1 text-sm font-medium text-neutral-600">
              Mensagens
            </p>
            <p className="mt-2 text-xs text-neutral-400">
              {mensagens.filter((m) => !m.lida).length} não lidas
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
              <div className="border-b border-neutral-100 p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50">
                      <Building2 size={20} className="text-emerald-600" />
                    </div>
                    <div>
                      <h2 className="font-bold text-neutral-900">
                        Arrendamento Ativo
                      </h2>
                      <p className="text-xs text-neutral-500">
                        Ref: {arrendamentoAtivo.id}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/arrendamentos/${arrendamentoAtivo.id}`}
                    className="text-sm font-medium text-emerald-600 hover:text-emerald-700"
                  >
                    Ver detalhes <ChevronRight size={14} className="inline" />
                  </Link>
                </div>
              </div>

              <div className="p-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                      Imóvel
                    </p>
                    <p className="font-semibold text-neutral-900">
                      {arrendamentoAtivo.imovel}
                    </p>
                    <p className="text-sm text-neutral-600">
                      {arrendamentoAtivo.endereco}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                      Período
                    </p>
                    <p className="text-sm text-neutral-900">
                      {arrendamentoAtivo.dataInicio} —{" "}
                      {arrendamentoAtivo.dataFim}
                    </p>
                    <p className="text-sm text-neutral-600 mt-1">
                      Renovação: Automática
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                      Proprietário
                    </p>
                    <p className="text-sm font-medium text-neutral-900">
                      {arrendamentoAtivo.proprietario}
                    </p>
                    <p className="text-sm text-neutral-600">
                      {arrendamentoAtivo.telefoneProprietario}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                      Valor Mensal
                    </p>
                    <p className="text-2xl font-bold text-emerald-600">
                      {arrendamentoAtivo.valorMensal.toLocaleString()} Kz
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
              <div className="border-b border-neutral-100 p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50">
                      <CreditCard size={20} className="text-emerald-600" />
                    </div>
                    <h2 className="font-bold text-neutral-900">
                      Histórico de Pagamentos
                    </h2>
                  </div>
                  <Link
                    href="/pagamentos"
                    className="text-sm font-medium text-emerald-600 hover:text-emerald-700"
                  >
                    Ver todos <ChevronRight size={14} className="inline" />
                  </Link>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-neutral-50">
                    <tr className="border-b border-neutral-100">
                      <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-neutral-600">
                        Mês
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-neutral-600">
                        Data
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-neutral-600">
                        Valor
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-neutral-600">
                        Estado
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-neutral-600">
                        Recibo
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {pagamentosHistorico.map((pag, i) => (
                      <tr
                        key={i}
                        className="hover:bg-neutral-50 transition-colors"
                      >
                        <td className="px-5 py-3 text-sm font-medium text-neutral-900">
                          {pag.mes}
                        </td>
                        <td className="px-5 py-3 text-sm text-neutral-600">
                          {pag.data}
                        </td>
                        <td className="px-5 py-3 text-sm font-semibold text-neutral-900">
                          {pag.valor.toLocaleString()} Kz
                        </td>
                        <td className="px-5 py-3">
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                            <CheckCircle2 size={12} />
                            Pago
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          <button className="flex items-center gap-1.5 text-sm font-medium text-emerald-600 hover:text-emerald-700">
                            <Download size={14} />
                            {pag.recibo}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
              <div className="border-b border-neutral-100 p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50">
                      <Wrench size={20} className="text-orange-600" />
                    </div>
                    <h2 className="font-bold text-neutral-900">
                      Manutenção & Reparações
                    </h2>
                  </div>
                  <button
                    onClick={() => setModal(true)}
                    className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    + Novo pedido
                  </button>
                </div>
              </div>

              <div className="p-5">
                <div className="space-y-3">
                  {manutencao.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-4 rounded-lg border border-neutral-100 p-4 hover:border-emerald-200 transition-colors"
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${item.status === "concluido" ? "bg-emerald-50" : "bg-orange-50"}`}
                      >
                        {item.status === "concluido" ? (
                          <CheckCircle2
                            size={20}
                            className="text-emerald-600"
                          />
                        ) : (
                          <Clock size={20} className="text-orange-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-semibold text-neutral-900">
                              {item.descricao}
                            </p>
                            <p className="text-xs text-neutral-500 mt-1">
                              Ref: {item.id} • {item.data}
                            </p>
                          </div>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              item.status === "concluido"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-orange-100 text-orange-700"
                            }`}
                          >
                            {item.status === "concluido"
                              ? "Concluído"
                              : "Em progresso"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
              <div className="border-b border-neutral-100 p-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50">
                    <MessageSquare size={16} className="text-purple-600" />
                  </div>
                  <h3 className="font-bold text-neutral-900">Mensagens</h3>
                </div>
              </div>
              <div className="divide-y divide-neutral-100">
                {mensagens.map((msg, i) => (
                  <button
                    key={i}
                    className="w-full p-4 text-left hover:bg-neutral-50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="font-semibold text-sm text-neutral-900">
                        {msg.de}
                      </p>
                      {!msg.lida && (
                        <span className="h-2 w-2 rounded-full bg-red-500" />
                      )}
                    </div>
                    <p className="text-sm text-neutral-600 line-clamp-2">
                      {msg.assunto}
                    </p>
                    <p className="text-xs text-neutral-400 mt-1">{msg.data}</p>
                  </button>
                ))}
              </div>
              <div className="border-t border-neutral-100 p-3">
                <Link
                  href="/mensagens"
                  className="block w-full rounded-lg bg-neutral-50 py-2 text-center text-sm font-medium text-neutral-700 hover:bg-neutral-100"
                >
                  Ver todas as mensagens
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
              <div className="border-b border-neutral-100 p-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50">
                    <FileCheck size={16} className="text-blue-600" />
                  </div>
                  <h3 className="font-bold text-neutral-900">Documentos</h3>
                </div>
              </div>
              <div className="p-4 space-y-2">
                {documentos.map((doc, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-lg border border-neutral-100 p-3 hover:border-emerald-200 transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <FileText
                        size={18}
                        className="text-neutral-400 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-neutral-900 truncate">
                          {doc.tipo}
                        </p>
                        <p className="text-xs text-neutral-500">{doc.size}</p>
                      </div>
                    </div>
                    <button className="text-emerald-600 hover:text-emerald-700 shrink-0">
                      <Download size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
              <div className="border-b border-neutral-100 p-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
                    <Zap size={16} className="text-emerald-600" />
                  </div>
                  <h3 className="font-bold text-neutral-900">Serviços</h3>
                </div>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap size={16} className="text-amber-500" />
                    <span className="text-sm font-medium text-neutral-700">
                      Electricidade
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-600">
                    Activo
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Droplet size={16} className="text-blue-500" />
                    <span className="text-sm font-medium text-neutral-700">
                      Água
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-600">
                    Activo
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Shield size={16} className="text-purple-500" />
                    <span className="text-sm font-medium text-neutral-700">
                      Segurança
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-600">
                    24/7
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border-2 border-dashed border-emerald-200 bg-emerald-50 p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600">
                  <Phone size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900">
                    Precisa de ajuda?
                  </h3>
                  <p className="text-xs text-neutral-600">Suporte 24/7</p>
                </div>
              </div>
              <div className="space-y-2">
                <a
                  href="tel:+244923000000"
                  className="flex items-center gap-2 text-sm font-medium text-emerald-700 hover:text-emerald-800"
                >
                  <Phone size={14} />
                  +244 923 000 000
                </a>
                <a
                  href="mailto:suporte@arrendaja.ao"
                  className="flex items-center gap-2 text-sm font-medium text-emerald-700 hover:text-emerald-800"
                >
                  <Mail size={14} />
                  suporte@arrendaja.ao
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {modal && <Modal closeModalFn={closeModalFn} />}
    </div>
  );
}
