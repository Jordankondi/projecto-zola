"use client";

import { PerfilModal } from "@/components/perfil-modal";
import {
  financeiro,
  imoveis,
  manutencaoPendente,
  pedidosContacto,
  receitaMensal,
} from "@/constants/app";
import { useAuth } from "@/context/auth-context";
import {
  AlertCircle,
  BarChart3,
  Building2,
  CheckCircle2,
  DollarSign,
  Download,
  Edit,
  Eye,
  FileText,
  Home,
  MapPin,
  MessageSquare,
  Pause,
  Play,
  Plus,
  TrendingUp,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardProprietarioPage() {
  // Mock data
  const { usuario } = useAuth();
  const router = useRouter();
  const [perfilModal, setPerfilModal] = useState(true);

  useEffect(() => {
    if (!usuario) {
      router.replace("/entrar");
    }
  });

  const maxReceita = Math.max(...receitaMensal.map((r) => r.valor));

  const imoveisOcupados = imoveis.filter((i) => i.status === "ocupado").length;
  // const imoveisDisponiveis = imoveis.filter(
  //   (i) => i.status === "disponivel",
  // ).length;

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="border-b border-neutral-200 bg-white shadow-sm">
        <div className="mx-15 px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-xl font-bold text-neutral-900 sm:text-2xl">
                Painel do Proprietário
              </h1>
              <p className="text-sm text-neutral-500">
                Gerir imóveis, inquilinos e receitas
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 rounded-lg border cursor-pointer border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700">
                <Download size={16} />
                Relatório
              </button>
              <Link
                href="/proprietario/imoveis/novo"
                className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700"
              >
                <Plus size={16} />
                Publicar imóvel
              </Link>

              <button className="relative cursor-pointer">
                <div className="hover:cursor-pointer flex size-9 items-center justify-center rounded-full bg-emerald-100 ring-2 ring-emerald-200">
                  <button
                    onClick={() => setPerfilModal(!perfilModal)}
                    className="text-xl font-bold text-emerald-700 hover:cursor-pointer"
                  >
                    {usuario?.nome.charAt(0)}
                  </button>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-15 px-4 py-6 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
          <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50">
                <DollarSign size={20} className="text-emerald-600" />
              </div>
              <div className="flex items-center gap-1 text-xs">
                <TrendingUp size={14} className="text-emerald-600" />
                <span className="font-semibold text-emerald-600">
                  +{financeiro.crescimentoMensal}%
                </span>
              </div>
            </div>
            <p className="text-2xl font-bold text-neutral-900">
              {(financeiro.receitaMensal / 1000000).toFixed(2)}M Kz
            </p>
            <p className="mt-1 text-sm font-medium text-neutral-600">
              Receita mensal
            </p>
            <p className="mt-2 text-xs text-neutral-400">Fevereiro 2025</p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                <BarChart3 size={20} className="text-blue-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-neutral-900">
              {(financeiro.receitaAnual / 1000000).toFixed(2)}M Kz
            </p>
            <p className="mt-1 text-sm font-medium text-neutral-600">
              Receita anual (YTD)
            </p>
            <p className="mt-2 text-xs text-neutral-400">Jan - Fev 2025</p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50">
                <Home size={20} className="text-purple-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-neutral-900">
              {financeiro.taxaOcupacao}%
            </p>
            <p className="mt-1 text-sm font-medium text-neutral-600">
              Taxa de ocupação
            </p>
            <p className="mt-2 text-xs text-neutral-400">
              {imoveisOcupados} de {imoveis.length} ocupados
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50">
                <AlertCircle size={20} className="text-amber-600" />
              </div>
              {financeiro.pagamentosPendentes > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
                  {financeiro.pagamentosPendentes}
                </span>
              )}
            </div>
            <p className="text-2xl font-bold text-neutral-900">
              {(financeiro.valorPendente / 1000).toFixed(0)}K Kz
            </p>
            <p className="mt-1 text-sm font-medium text-neutral-600">
              Pagamentos pendentes
            </p>
            <p className="mt-2 text-xs text-neutral-400">
              {financeiro.pagamentosPendentes} inquilinos
            </p>
          </div>
        </div>

        <div className="mb-6 rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-neutral-900">
                Evolução da Receita
              </h2>
              <p className="text-sm text-neutral-500">Últimos 6 meses</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="flex items-center gap-1 text-emerald-600">
                <TrendingUp size={16} />
                <span className="font-semibold">+8.2%</span>
              </span>
              <span className="text-neutral-400">vs período anterior</span>
            </div>
          </div>

          <div className="flex items-end justify-between gap-2 h-48">
            {receitaMensal.map((item, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <div className="relative w-full">
                  <div
                    className="w-full rounded-t-lg bg-emerald-500 transition-all hover:bg-emerald-600"
                    style={{ height: `${(item.valor / maxReceita) * 160}px` }}
                  />
                  <div className="mt-2 text-center">
                    <p className="text-xs font-semibold text-neutral-900">
                      {(item.valor / 1000).toFixed(0)}K
                    </p>
                  </div>
                </div>
                <p className="text-xs font-medium text-neutral-500">
                  {item.mes}
                </p>
              </div>
            ))}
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
                        Meus Imóveis
                      </h2>
                      <p className="text-xs text-neutral-500">
                        {imoveis.length} propriedades
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/dashboard/proprietario/imoveis"
                    className="text-sm font-medium text-emerald-600 hover:text-emerald-700"
                  >
                    Ver todos
                  </Link>
                </div>
              </div>

              <div className="divide-y divide-neutral-100">
                {imoveis.map((imovel) => (
                  <div
                    key={imovel.id}
                    className="p-5 hover:bg-neutral-50 transition-colors"
                  >
                    <div className="flex gap-4">
                      <div className="h-20 w-28 shrink-0 overflow-hidden rounded-lg bg-neutral-200">
                        <img
                          src={imovel.imagem}
                          alt={imovel.titulo}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="min-w-0">
                            <h3 className="font-semibold text-neutral-900 truncate">
                              {imovel.titulo}
                            </h3>
                            <p className="text-sm text-neutral-500 flex items-center gap-1">
                              <MapPin size={12} />
                              {imovel.endereco}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              imovel.status === "ocupado"
                                ? "bg-emerald-100 text-emerald-700"
                                : imovel.status === "disponivel"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-amber-100 text-amber-700"
                            }`}
                          >
                            {imovel.status === "ocupado"
                              ? "Ocupado"
                              : imovel.status === "disponivel"
                                ? "Disponível"
                                : "Manutenção"}
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm">
                            <span className="font-bold text-emerald-600">
                              {(imovel.valor / 1000).toFixed(0)}K Kz/mês
                            </span>
                            <span className="text-neutral-400">•</span>
                            <span className="flex items-center gap-1 text-neutral-500">
                              <Eye size={14} />
                              {imovel.visualizacoes}
                            </span>
                            <span className="flex items-center gap-1 text-neutral-500">
                              <MessageSquare size={14} />
                              {imovel.contactos}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-600">
                              <Edit size={14} />
                            </button>
                            <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:bg-neutral-50">
                              {imovel.status === "disponivel" ? (
                                <Pause size={14} />
                              ) : (
                                <Play size={14} />
                              )}
                            </button>
                          </div>
                        </div>

                        {imovel.inquilino && (
                          <div className="mt-2 pt-2 border-t border-neutral-100 flex items-center justify-between text-xs">
                            <span className="text-neutral-600">
                              Inquilino:{" "}
                              <span className="font-medium text-neutral-900">
                                {imovel.inquilino}
                              </span>
                            </span>
                            <span className="text-neutral-500">
                              Próx. pag.: {imovel.proximoPagamento}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
              <div className="border-b border-neutral-100 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                    <FileText size={20} className="text-blue-600" />
                  </div>
                  <h2 className="font-bold text-neutral-900">
                    Arrendamentos Ativos
                  </h2>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-neutral-50">
                    <tr className="border-b border-neutral-100">
                      <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-neutral-600">
                        Inquilino
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-neutral-600">
                        Imóvel
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-neutral-600">
                        Valor
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-neutral-600">
                        Próx. Pag.
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-neutral-600">
                        Estado
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {imoveis
                      .filter((i) => i.inquilino)
                      .map((imovel) => (
                        <tr
                          key={imovel.id}
                          className="hover:bg-neutral-50 transition-colors"
                        >
                          <td className="px-5 py-3 text-sm font-medium text-neutral-900">
                            {imovel.inquilino}
                          </td>
                          <td className="px-5 py-3 text-sm text-neutral-600">
                            {imovel.titulo}
                          </td>
                          <td className="px-5 py-3 text-sm font-semibold text-neutral-900">
                            {(imovel.valor / 1000).toFixed(0)}K Kz
                          </td>
                          <td className="px-5 py-3 text-sm text-neutral-600">
                            {imovel.proximoPagamento}
                          </td>
                          <td className="px-5 py-3">
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                              <CheckCircle2 size={12} />
                              Em dia
                            </span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
              <div className="border-b border-neutral-100 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50">
                      <MessageSquare size={16} className="text-purple-600" />
                    </div>
                    <h3 className="font-bold text-neutral-900">Pedidos</h3>
                  </div>
                  {pedidosContacto.filter((p) => !p.respondido).length > 0 && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                      {pedidosContacto.filter((p) => !p.respondido).length}
                    </span>
                  )}
                </div>
              </div>

              <div className="divide-y divide-neutral-100">
                {pedidosContacto.slice(0, 3).map((pedido) => (
                  <div
                    key={pedido.id}
                    className="p-4 hover:bg-neutral-50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <p className="font-semibold text-sm text-neutral-900">
                          {pedido.nome}
                        </p>
                        <p className="text-xs text-neutral-500">
                          {pedido.imovel}
                        </p>
                      </div>
                      {!pedido.respondido && (
                        <span className="h-2 w-2 rounded-full bg-red-500" />
                      )}
                    </div>
                    <p className="text-sm text-neutral-600 line-clamp-2 mb-2">
                      {pedido.mensagem}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-neutral-400">
                        {pedido.data}
                      </span>
                      {!pedido.respondido && (
                        <button className="text-xs font-semibold text-emerald-600 hover:text-emerald-700">
                          Responder
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-neutral-100 p-3">
                <Link
                  href="/dashboard/proprietario/contactos"
                  className="block w-full rounded-lg bg-neutral-50 py-2 text-center text-sm font-medium text-neutral-700 hover:bg-neutral-100"
                >
                  Ver todos os pedidos
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
                  <TrendingUp size={16} className="text-emerald-600" />
                </div>
                <h3 className="font-bold text-neutral-900">Performance</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-neutral-600">
                      Taxa de resposta
                    </span>
                    <span className="text-sm font-bold text-emerald-600">
                      92%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                    <div className="h-full w-[92%] bg-emerald-500 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-neutral-600">
                      Conversão
                    </span>
                    <span className="text-sm font-bold text-blue-600">15%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                    <div className="h-full w-[15%] bg-blue-500 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-neutral-600">
                      Satisfação
                    </span>
                    <span className="text-sm font-bold text-purple-600">
                      4.8/5
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                    <div className="h-full w-[96%] bg-purple-500 rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            {manutencaoPendente.length > 0 && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500">
                    <Wrench size={16} className="text-white" />
                  </div>
                  <h3 className="font-bold text-neutral-900">Manutenção</h3>
                </div>

                <div className="space-y-3">
                  {manutencaoPendente.map((item, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-amber-200 bg-white p-3"
                    >
                      <p className="text-sm font-semibold text-neutral-900">
                        {item.imovel}
                      </p>
                      <p className="text-sm text-neutral-600 mt-1">
                        {item.descricao}
                      </p>
                      <span
                        className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${
                          item.urgencia === "alta"
                            ? "bg-red-100 text-red-700"
                            : item.urgencia === "media"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {item.urgencia === "alta"
                          ? "Urgente"
                          : item.urgencia === "media"
                            ? "Média"
                            : "Baixa"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-xl border-2 border-dashed border-emerald-200 bg-emerald-50 p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600">
                  <AlertCircle size={16} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900 mb-1">
                    Dica profissional
                  </h3>
                  <p className="text-sm text-neutral-700">
                    Imóveis com fotos de qualidade recebem 3x mais contactos.
                    Responda rapidamente para aumentar conversões.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {perfilModal && (
        <PerfilModal email={usuario?.email} name={usuario?.nome} />
      )}
    </div>
  );
}
