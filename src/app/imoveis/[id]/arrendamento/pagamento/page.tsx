import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { FormArrendamento } from "./form-arrendamento";

const IMOVEIS: Record<string, { titulo: string; preco: number }> = {
  "1": { titulo: "T2 com varanda em Luanda", preco: 320000 },
  "2": { titulo: "Apartamento T1 renovado", preco: 180000 },
  "3": { titulo: "Moradia T3 com jardim", preco: 350000 },
  "4": { titulo: "T2 luminoso perto do Kinaxixi", preco: 300000 },
  "5": { titulo: "Estúdio mobilado no centro", preco: 120000 },
  "6": { titulo: "T3 com terraço e vistas", preco: 420000 },
};

const TAXA_PLATAFORMA_PERCENT = 5;

export default async function PagamentoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const imovel = IMOVEIS[id];

  if (!imovel) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12 text-center">
        <h1 className="text-xl font-semibold text-neutral-900">
          Imóvel não encontrado
        </h1>
        <Link
          href="/imoveis"
          className="mt-4 inline-block text-emerald-600 hover:underline"
        >
          Ver imóveis
        </Link>
      </div>
    );
  }

  const taxaPlataforma = (imovel.preco * TAXA_PLATAFORMA_PERCENT) / 100;
  const total = imovel.preco + taxaPlataforma;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href={`/imoveis/${id}/arrendamento/`}
        className="mb-6 inline-flex gap-1 items-center text-sm text-neutral-600 transition hover:text-neutral-900"
      >
        <ArrowLeft size={14} /> Voltar
      </Link>

      <div className="mb-8 flex items-center gap-2 text-sm">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-200 font-medium text-neutral-500">
          1
        </span>
        <span className="h-0.5 w-8 bg-emerald-400" aria-hidden />
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 font-medium text-white">
          2
        </span>
        <span className="h-0.5 w-8 bg-neutral-300" aria-hidden />
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-200 font-medium text-neutral-500">
          3
        </span>
        <span className="ml-2 text-neutral-500">
          Resumo → Pagamento → Confirmação
        </span>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-neutral-900">Pagamento</h1>
        <p className="mt-2 text-neutral-600">
          Completa o pagamento para formalizar o arrendamento. O valor é
          processado de forma segura e recebes o contrato e o recibo na área de
          conta.
        </p>

        <div className="mt-8 space-y-4 rounded-lg border border-neutral-200 bg-neutral-50 p-5">
          <div className="flex justify-between text-neutral-700">
            <span>{imovel.titulo}</span>
            <span>{imovel.preco} Kz</span>
          </div>
          <div className="flex justify-between text-neutral-600">
            <span>Taxa da plataforma ({TAXA_PLATAFORMA_PERCENT}%)</span>
            <span>{taxaPlataforma.toFixed(2)} Kz</span>
          </div>
          <p className="text-xs text-neutral-500">
            A taxa cobre a intermediação, contrato digital, recibos e suporte.
          </p>
          <div className="flex justify-between border-t border-neutral-200 pt-3 font-semibold text-neutral-900">
            <span>Total</span>
            <span>{total.toFixed(2)} Kz</span>
          </div>
        </div>

        <p className="mt-4 text-sm font-medium text-neutral-700">
          Método de pagamento
        </p>
        <div className="mt-2 flex gap-3">
          <button
            type="button"
            className="rounded-lg border-2 border-emerald-600 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 disabled:opacity-60"
          >
            Cartão Multicaixa
          </button>
          <button
            type="button"
            className="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50 disabled:opacity-60"
          >
            Referência/Transferência
          </button>
        </div>

        <FormArrendamento total={total} />

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-600">
          <span className="flex items-center gap-2">
            <span aria-hidden>🔒</span> Pagamento seguro (SSL)
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden>✓</span> Dados protegidos (PCI DSS)
          </span>
        </div>

        <p className="mt-6 text-center text-xs text-neutral-500">
          Ao pagar, aceitas os Termos e Condições e a Política de Privacidade. A
          percentagem da plataforma é cobrada para manter o serviço, o contrato
          digital e o suporte. Em caso de dúvidas, contacta o suporte.
        </p>
      </div>
    </div>
  );
}
