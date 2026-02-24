import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const IMOVEIS: Record<
  string,
  { titulo: string; localizacao: string; preco: number }
> = {
  "1": {
    titulo: "T2 com varanda em Luanda",
    localizacao: "Luanda, Talatona",
    preco: 320000,
  },
  "2": {
    titulo: "Apartamento T1 renovado",
    localizacao: "Benguela, Centro",
    preco: 180000,
  },
  "3": {
    titulo: "Moradia T3 com jardim",
    localizacao: "Huíla, Lubango",
    preco: 350000,
  },
  "4": {
    titulo: "T2 luminoso perto do Kinaxixi",
    localizacao: "Luanda, Kinaxixi",
    preco: 300000,
  },
  "5": {
    titulo: "Estúdio mobilado no centro",
    localizacao: "Huambo, Centro",
    preco: 120000,
  },
  "6": {
    titulo: "T3 com terraço e vistas",
    localizacao: "Namibe, Moçâmedes",
    preco: 420000,
  },
};

export default async function ArrendamentoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const imovel = IMOVEIS[id];

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href={`/imoveis/${id}`}
        className="mb-6 inline-flex gap-1 items-center text-sm text-neutral-600 transition hover:text-neutral-900"
      >
        <ArrowLeft size={14} /> Voltar ao imóvel
      </Link>

      <div className="mb-8 flex items-center gap-2 text-sm">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 font-medium text-white">
          1
        </span>
        <span className="h-0.5 w-8 bg-neutral-300" aria-hidden />
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-200 font-medium text-neutral-500">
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
        <h1 className="text-2xl font-bold text-neutral-900">
          Iniciar arrendamento
        </h1>
        <p className="mt-2 text-neutral-600">
          Confirma os dados do imóvel e avança para o pagamento. O contrato e os
          recibos ficarão disponíveis na tua área de conta após a conclusão.
        </p>

        <div className="mt-8 rounded-lg border border-neutral-200 bg-neutral-50 p-5">
          <h2 className="font-semibold text-neutral-900">{imovel.titulo}</h2>
          <p className="mt-1 text-sm text-neutral-600">{imovel.localizacao}</p>
          <p className="mt-3 text-xl font-semibold text-neutral-900">
            {imovel.preco} Kz{" "}
            <span className="text-sm font-normal text-neutral-500">/ mês</span>
          </p>
        </div>

        <div className="mt-8 rounded-lg border border-emerald-100 bg-emerald-50 p-5">
          <h3 className="font-medium text-neutral-900">
            O que está incluído neste processo
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-neutral-700">
            <li>• Contrato de arrendamento em formato digital (PDF)</li>
            <li>
              • Pagamento seguro pela plataforma (cartão ou outros métodos)
            </li>
            <li>• Recibos de pagamento na área de conta</li>
            <li>• Suporte Arrenda Já em caso de dúvidas ou litígios</li>
            <li>
              • A plataforma cobra uma percentagem sobre a renda (mostrada no
              próximo passo)
            </li>
          </ul>
        </div>

        <div className="mt-8 space-y-4">
          <p className="text-sm text-neutral-600">
            Ao avançar, serás redirecionado para a página de pagamento. O valor
            total (renda + taxa da plataforma) será mostrado antes de
            confirmares.
          </p>
          <Link
            href={`/imoveis/${id}/arrendamento/pagamento`}
            className="block w-full rounded-lg bg-emerald-600 py-3 text-center font-medium text-white transition hover:bg-emerald-700"
          >
            Avançar para pagamento
          </Link>
        </div>
      </div>
    </div>
  );
}
