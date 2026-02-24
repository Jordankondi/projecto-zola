"use client";

import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  CalendarCheck,
  Car,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  MapPin,
  Maximize2,
  Share2,
  Star,
  Train,
  Wifi,
  Wind,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

type Imovel = {
  titulo: string;
  localizacao: string;
  preco: number;
  tipologia: string;
  descricao: string;
  area: number;
  quartos: number;
  wc: number;
  ano: number;
  certificadoEnergetico: string;
  equipamentos: string[];
  proprietario: string;
  membroDesde: string;
  tempoResposta: string;
  disponibilidade: string;
  zonaDescricao?: string;
  transportes?: string[];
  pontosInteresse?: string[];
  images: string[];
};

const IMOVEIS: Record<string, Imovel> = {
  "1": {
    titulo: "T2 com varanda em Luanda",
    localizacao: "Luanda, Talatona",
    preco: 320000,
    tipologia: "T2",
    area: 78,
    quartos: 2,
    wc: 1,
    ano: 2016,
    certificadoEnergetico: "B",
    descricao:
      "Apartamento luminoso com varanda virada a sul, ideal para quem procura luz natural e espaço para lazer. Cozinha equipada e casa de banho renovada. Sala de estar ampla com acesso à varanda. Próximo da Via Expressa, supermercados e escolas. Disponível a partir de março. Aceita animais de pequeno porte mediante acordo.",
    equipamentos: [
      "Wi-Fi incluído",
      "Ar condicionado",
      "Varanda",
      "Cozinha equipada",
      "Estores",
    ],
    proprietario: "Maria S.",
    membroDesde: "Fev 2024",
    tempoResposta: "Responde em menos de 24h",
    disponibilidade: "A partir de 1 mar 2026",
    zonaDescricao:
      "Talatona é uma zona moderna de Luanda, com condomínios, serviços e acesso rápido à Via Expressa e à zona de Benfica.",
    transportes: [
      "Táxis e mototáxis",
      "Autocarros urbanos",
      "Via Expressa a 5 min",
    ],
    pontosInteresse: [
      "Belas Shopping (15 min)",
      "Praia da Ilha (25 min)",
      "Supermercados e serviços próximos",
    ],
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80",
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=900&q=80",
      "https://images.unsplash.com/photo-1556039469-f09523e17bc6?w=900&q=80",
      "https://images.unsplash.com/photo-1556084299-76767810026b?w=900&q=80",
      "https://images.unsplash.com/photo-1556084299-de678285c065?w=900&q=80",
    ],
  },
  "2": {
    titulo: "Apartamento T1 renovado",
    localizacao: "Benguela, Centro",
    preco: 180000,
    tipologia: "T1",
    area: 48,
    quartos: 1,
    wc: 1,
    ano: 2012,
    certificadoEnergetico: "B",
    descricao:
      "T1 renovado em 2024, com boa ventilação e janelas amplas. Cozinha aberta para a sala e casa de banho moderna. Zona central, com comércio e serviços. Ideal para profissional ou estudante.",
    equipamentos: ["Wi-Fi incluído", "Janelas amplas", "Cozinha equipada"],
    proprietario: "João P.",
    membroDesde: "Ago 2023",
    tempoResposta: "Responde em menos de 12h",
    disponibilidade: "Imediato",
    zonaDescricao:
      "Centro de Benguela com comércio, bancos e restaurantes, a poucos minutos da marginal.",
    transportes: [
      "Táxis",
      "Candongueiros",
      "Acessos rápidos às principais avenidas",
    ],
    pontosInteresse: [
      "Marginal de Benguela",
      "Mercado do Benfica",
      "Praia Morena (20 min)",
    ],
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=80",
      "https://images.unsplash.com/photo-1556084299-de678285c065?w=900&q=80",
      "https://images.unsplash.com/photo-1556039469-f09523e17bc6?w=900&q=80",
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=900&q=80",
      "https://images.unsplash.com/photo-1556084299-76767810026b?w=900&q=80",
    ],
  },
  "3": {
    titulo: "Moradia T3 com jardim",
    localizacao: "Huíla, Lubango",
    preco: 350000,
    tipologia: "T3",
    area: 130,
    quartos: 3,
    wc: 2,
    ano: 2009,
    certificadoEnergetico: "C",
    descricao:
      "Moradia com jardim, garagem para um carro e arrecadação. Sala ampla, cozinha e wc de apoio no rés-do-chão. No primeiro andar: 3 quartos e casa de banho completa. Ideal para família. Taxas de condomínio incluídas. Zona residencial tranquila, com escolas e supermercados próximos.",
    equipamentos: [
      "Garagem",
      "Jardim",
      "Arrecadação",
      "Cozinha equipada",
      "Depósito de água",
    ],
    proprietario: "Ana R.",
    membroDesde: "Nov 2022",
    tempoResposta: "Responde em menos de 24h",
    disponibilidade: "A partir de 15 fev 2026",
    zonaDescricao:
      "Lubango é uma cidade tranquila, com clima ameno, escolas e serviços próximos.",
    transportes: ["Táxis", "Autocarros urbanos"],
    pontosInteresse: [
      "Serra da Leba",
      "Centro do Lubango",
      "Supermercados e escolas",
    ],
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80",
      "https://images.unsplash.com/photo-1556084299-76767810026b?w=900&q=80",
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=900&q=80",
    ],
  },
  "4": {
    titulo: "T2 luminoso perto do Kinaxixi",
    localizacao: "Luanda, Kinaxixi",
    preco: 300000,
    tipologia: "T2",
    area: 70,
    quartos: 2,
    wc: 1,
    ano: 2019,
    certificadoEnergetico: "B",
    descricao:
      "Apartamento em prédio recente, a poucos minutos do Kinaxixi. Sala e cozinha em open space, dois quartos e casa de banho. Varanda com boa exposição solar. Zona central com serviços e comércio.",
    equipamentos: ["Wi-Fi", "Varanda", "Cozinha equipada", "Ar condicionado"],
    proprietario: "Pedro M.",
    membroDesde: "Jan 2025",
    tempoResposta: "Responde em menos de 24h",
    disponibilidade: "A partir de 1 abr 2026",
    zonaDescricao:
      "Kinaxixi é uma zona central de Luanda, com acesso à Marginal, bancos e comércio.",
    transportes: ["Táxis", "Autocarros urbanos", "Acesso fácil à Marginal"],
    pontosInteresse: [
      "Praça do Kinaxixi",
      "Marginal de Luanda",
      "Serviços e bancos",
    ],
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80",
      "https://images.unsplash.com/photo-1556039469-f09523e17bc6?w=900&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=80",
    ],
  },
  "5": {
    titulo: "Estúdio mobilado no centro",
    localizacao: "Huambo, Centro",
    preco: 120000,
    tipologia: "T0",
    area: 32,
    quartos: 0,
    wc: 1,
    ano: 2021,
    certificadoEnergetico: "A",
    descricao:
      "Estúdio mobilado e equipado, pronto a habitar. Inclui cama, secretária, cozinha equipada e casa de banho. Wi-Fi incluído. Ideal para estudante ou profissional. Centro do Huambo, perto de comércio e serviços.",
    equipamentos: ["Wi-Fi", "Mobilado", "Cozinha equipada", "Varanda"],
    proprietario: "Rita L.",
    membroDesde: "Set 2024",
    tempoResposta: "Responde em menos de 12h",
    disponibilidade: "Imediato",
    zonaDescricao:
      "Centro do Huambo com comércio, serviços e fácil acesso a transportes.",
    transportes: ["Táxis", "Transporte urbano"],
    pontosInteresse: [
      "Universidade José Eduardo dos Santos",
      "Mercados e comércio",
      "Serviços públicos",
    ],
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=80",
      "https://images.unsplash.com/photo-1556084299-de678285c065?w=900&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=80",
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=900&q=80",
      "https://images.unsplash.com/photo-1556039469-f09523e17bc6?w=900&q=80",
    ],
  },
  "6": {
    titulo: "T3 com terraço e vistas",
    localizacao: "Namibe, Moçâmedes",
    preco: 420000,
    tipologia: "T3",
    area: 98,
    quartos: 3,
    wc: 2,
    ano: 2017,
    certificadoEnergetico: "B",
    descricao:
      "Apartamento com terraço e vistas para o mar. Sala e cozinha em open space, 3 quartos (um suite) e 2 casas de banho. Garagem incluída. Zona tranquila, perto da praia.",
    equipamentos: ["Terraço", "Ar condicionado", "Garagem", "Vistas mar"],
    proprietario: "Carlos F.",
    membroDesde: "Jun 2021",
    tempoResposta: "Responde em menos de 24h",
    disponibilidade: "A partir de 1 jun 2026",
    zonaDescricao:
      "Moçâmedes é uma cidade costeira com boa oferta de serviços e acesso à praia.",
    transportes: ["Táxis", "Acessos à estrada nacional"],
    pontosInteresse: [
      "Praia do Namibe",
      "Centro de Moçâmedes",
      "Restaurantes na marginal",
    ],
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=80",
      "https://images.unsplash.com/photo-1556084299-76767810026b?w=900&q=80",
    ],
  },
};

function getSemelhantes(id: string) {
  const current = IMOVEIS[id];
  if (!current) return [];
  return Object.entries(IMOVEIS)
    .filter(([k]) => k !== id)
    .slice(0, 3)
    .map(([k, v]) => ({ id: k, ...v }));
}

function EqIcon({ eq }: { eq: string }) {
  const lower = eq.toLowerCase();
  if (lower.includes("wi-fi"))
    return <Wifi size={14} className="text-emerald-500" />;
  if (lower.includes("ar condicionado"))
    return <Wind size={14} className="text-emerald-500" />;
  if (lower.includes("garagem"))
    return <Car size={14} className="text-emerald-500" />;
  return <span className="text-emerald-500">✦</span>;
}

function Carousel({ images }: { images: string[] }) {
  const [idx, setIdx] = useState(0);

  const prev = useCallback(
    () => setIdx((i) => (i === 0 ? images.length - 1 : i - 1)),
    [images.length],
  );
  const next = useCallback(
    () => setIdx((i) => (i === images.length - 1 ? 0 : i + 1)),
    [images.length],
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next]);

  return (
    <div className="w-full">
      <div
        className="relative w-full overflow-hidden rounded-2xl bg-neutral-200"
        style={{ aspectRatio: "16/9" }}
      >
        {images.map((src, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-500 ease-in-out"
            style={{ opacity: i === idx ? 1 : 0, zIndex: i === idx ? 1 : 0 }}
          >
            <Image
              src={src}
              alt={`Foto ${i + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 800px"
              priority={i === 0}
            />
          </div>
        ))}

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-black/40 to-transparent z-[2]" />

        <div className="absolute top-3 right-3 z-[3] flex items-center rounded-full bg-black/50 px-2.5 py-1 backdrop-blur">
          <span className="text-xs font-semibold text-white">
            {idx + 1} / {images.length}
          </span>
        </div>

        <button
          onClick={prev}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-[3] flex h-9 w-9 items-center justify-center rounded-full bg-white/80 shadow-sm backdrop-blur transition-colors hover:bg-white"
          aria-label="Imagem anterior"
        >
          <ChevronLeft size={20} className="text-neutral-800" />
        </button>
        <button
          onClick={next}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-[3] flex h-9 w-9 items-center justify-center rounded-full bg-white/80 shadow-sm backdrop-blur transition-colors hover:bg-white"
          aria-label="Próxima imagem"
        >
          <ChevronRight size={20} className="text-neutral-800" />
        </button>

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-[3] flex gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === idx ? "w-5 bg-white" : "w-2 bg-white/50 hover:bg-white/80"}`}
              aria-label={`Ir para foto ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-200 ${
              i === idx
                ? "border-emerald-500 shadow-sm"
                : "border-transparent hover:border-neutral-300"
            }`}
          >
            <Image
              src={src}
              alt={`Miniatura ${i + 1}`}
              fill
              className="object-cover"
              sizes="96px"
            />
            {i !== idx && <div className="absolute inset-0 bg-black/10" />}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ImovelDetalhePage({ id }: { id: string }) {
  const imovel = IMOVEIS[id];
  if (!imovel) return null;
  const semelhantes = getSemelhantes(id);

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <nav
            className="flex items-center gap-1.5 text-xs text-neutral-400"
            aria-label="Navegação"
          >
            <Link href="/" className="hover:text-emerald-600 transition-colors">
              Início
            </Link>
            <ChevronRight size={12} className="text-neutral-300" />
            <Link
              href="/imoveis"
              className="hover:text-emerald-600 transition-colors"
            >
              Imóveis
            </Link>
            <ChevronRight size={12} className="text-neutral-300" />
            <span className="text-neutral-600 font-medium truncate max-w-[180px]">
              {imovel.titulo}
            </span>
          </nav>

          <Link
            href="/imoveis"
            className="mt-3 inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-emerald-600 transition-colors sm:hidden"
          >
            <ArrowLeft size={15} /> Voltar
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="min-w-0 flex-1">
            <Carousel images={imovel.images} />

            <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 mb-2">
                  <Building2 size={13} className="text-emerald-600" />
                  <span className="text-xs font-semibold text-emerald-700">
                    {imovel.tipologia} · {imovel.area} m²
                  </span>
                </div>
                <h1 className="text-2xl font-bold text-neutral-900 sm:text-3xl">
                  {imovel.titulo}
                </h1>
                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-neutral-500">
                  <MapPin size={14} className="text-neutral-400" />
                  {imovel.localizacao}
                </p>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-red-300 hover:text-red-500"
                  title="Guardar"
                >
                  <Heart size={18} />
                </button>
                <button
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-emerald-300 hover:text-emerald-600"
                  title="Partilhar"
                >
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-6">
              {[
                {
                  icon: BedDouble,
                  label:
                    imovel.quartos === 0
                      ? "Estúdio"
                      : `${imovel.quartos} Quartos`,
                },
                { icon: Bath, label: `${imovel.wc} WC` },
                { icon: Maximize2, label: `${imovel.area} m²` },
                { icon: Calendar, label: `Ano ${imovel.ano}` },
                { icon: Zap, label: `Cert. ${imovel.certificadoEnergetico}` },
                {
                  icon: CalendarCheck,
                  label: imovel.disponibilidade.includes("Imediato")
                    ? "Imediato"
                    : "Agendado",
                },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-1.5 rounded-xl border border-neutral-100 bg-white p-3 text-center shadow-sm"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50">
                    <Icon
                      size={18}
                      className="text-emerald-600"
                      strokeWidth={1.8}
                    />
                  </div>
                  <span className="text-xs font-medium text-neutral-600">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <section className="mt-8">
              <div className="flex items-center gap-2 mb-3">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    Descrição
                  </span>
                </div>
              </div>
              <p className="whitespace-pre-line text-sm text-neutral-600 leading-relaxed">
                {imovel.descricao}
              </p>
            </section>

            <section className="mt-8">
              <div className="flex items-center gap-2 mb-3">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    Equipamentos
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {imovel.equipamentos.map((eq) => (
                  <span
                    key={eq}
                    className="flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3.5 py-1.5 text-sm font-medium text-emerald-700"
                  >
                    <EqIcon eq={eq} />
                    {eq}
                  </span>
                ))}
              </div>
            </section>

            <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
                  <MapPin size={16} className="text-emerald-600" />
                </div>
                <h2 className="font-semibold text-neutral-900">Localização</h2>
              </div>

              {imovel.zonaDescricao && (
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {imovel.zonaDescricao}
                </p>
              )}

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {imovel.transportes && imovel.transportes.length > 0 && (
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <Train size={14} className="text-emerald-600" />
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                        Transportes
                      </h3>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {imovel.transportes.map((t) => (
                        <div
                          key={t}
                          className="flex items-start gap-2 text-sm text-neutral-600"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                          {t}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {imovel.pontosInteresse &&
                  imovel.pontosInteresse.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1.5 mb-2">
                        <Star size={14} className="text-emerald-600" />
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                          Pontos de interesse
                        </h3>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        {imovel.pontosInteresse.map((p) => (
                          <div
                            key={p}
                            className="flex items-start gap-2 text-sm text-neutral-600"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                            {p}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
              </div>

              <div className="mt-5 h-48 rounded-xl bg-neutral-100 flex items-center justify-center border border-dashed border-neutral-200">
                <div className="flex flex-col items-center gap-1.5 text-neutral-400">
                  <MapPin size={22} className="text-neutral-300" />
                  <span className="text-xs">Mapa interativo (em breve)</span>
                </div>
              </div>
            </section>

            <section className="mt-6 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
                  <BadgeCheck size={16} className="text-emerald-600" />
                </div>
                <h2 className="font-semibold text-neutral-900">Proprietário</h2>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 ring-2 ring-emerald-200">
                    <span className="text-lg font-bold text-emerald-700">
                      {imovel.proprietario.charAt(0)}
                    </span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 ring-2 ring-white">
                    <BadgeCheck size={12} className="text-white" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="font-semibold text-neutral-900">
                      {imovel.proprietario}
                    </p>
                  </div>
                  <p className="text-xs text-neutral-400">
                    Membro desde {imovel.membroDesde}
                  </p>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-neutral-500">
                    <Clock size={12} className="text-emerald-500" />
                    {imovel.tempoResposta}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/imoveis/${id}/contactar`}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 hover:shadow-md"
                >
                  Contactar proprietário <ArrowRight size={15} />
                </Link>
                <Link
                  href={`/imoveis/${id}/arrendamento`}
                  className="flex-1 flex items-center justify-center rounded-xl border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-700 transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  Iniciar arrendamento
                </Link>
              </div>
            </section>
          </div>

          <aside className="w-full shrink-0 lg:w-80">
            <div className="sticky top-20 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-neutral-900">
                    {imovel.preco.toLocaleString()}
                    <span className="text-base font-normal text-neutral-400">
                      {" "}
                      Kz
                    </span>
                  </p>
                  <p className="text-xs text-neutral-400">por mês</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 transition-colors hover:border-red-300 hover:text-red-500"
                    title="Guardar"
                  >
                    <Heart size={17} />
                  </button>
                  <button
                    type="button"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 transition-colors hover:border-emerald-300 hover:text-emerald-600"
                    title="Partilhar"
                  >
                    <Share2 size={17} />
                  </button>
                </div>
              </div>

              <div className="my-4 border-t border-neutral-100" />

              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-neutral-500">
                    <Building2 size={14} /> Tipologia
                  </span>
                  <span className="font-semibold text-neutral-800">
                    {imovel.tipologia}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-neutral-500">
                    <BedDouble size={14} /> Quartos
                  </span>
                  <span className="font-semibold text-neutral-800">
                    {imovel.quartos === 0 ? "Estúdio" : imovel.quartos}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-neutral-500">
                    <Bath size={14} /> WC
                  </span>
                  <span className="font-semibold text-neutral-800">
                    {imovel.wc}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-neutral-500">
                    <Maximize2 size={14} /> Área
                  </span>
                  <span className="font-semibold text-neutral-800">
                    {imovel.area} m²
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-neutral-500">
                    <MapPin size={14} /> Localização
                  </span>
                  <span className="font-semibold text-neutral-800 text-right max-w-[140px] truncate">
                    {imovel.localizacao}
                  </span>
                </div>
              </div>

              <div
                className={`mt-4 flex items-center gap-2 rounded-lg px-3 py-2 ${imovel.disponibilidade === "Imediato" ? "bg-emerald-50 border border-emerald-200" : "bg-amber-50 border border-amber-200"}`}
              >
                <CalendarCheck
                  size={15}
                  className={
                    imovel.disponibilidade === "Imediato"
                      ? "text-emerald-600"
                      : "text-amber-600"
                  }
                />
                <span
                  className={`text-xs font-semibold ${imovel.disponibilidade === "Imediato" ? "text-emerald-700" : "text-amber-700"}`}
                >
                  {imovel.disponibilidade}
                </span>
              </div>

              <div className="my-4 border-t border-neutral-100" />

              <Link
                href={`/imoveis/${id}/contactar`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 hover:shadow-md"
              >
                Contactar proprietário <ArrowRight size={15} />
              </Link>
              <Link
                href={`/imoveis/${id}/arrendamento`}
                className="mt-2.5 flex w-full items-center justify-center rounded-xl border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-700 transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
              >
                Iniciar arrendamento
              </Link>

              <p className="mt-4 text-center text-[11px] text-neutral-400">
                Transações seguras · Contrato digital · Suporte 24/7
              </p>
            </div>
          </aside>
        </div>

        {semelhantes.length > 0 && (
          <section className="mt-14">
            <div className="flex items-end justify-between gap-3 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 mb-2">
                  <Building2 size={13} className="text-emerald-600" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    Semelhantes
                  </span>
                </div>
                <h2 className="text-xl font-bold text-neutral-900">
                  Imóveis semelhantes
                </h2>
              </div>
              <Link
                href="/imoveis"
                className="hidden items-center gap-1.5 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors sm:flex"
              >
                Ver todos <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {semelhantes.map((s, i) => (
                <Link
                  key={s.id}
                  href={`/imoveis/${s.id}`}
                  className="group block overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:border-emerald-200"
                >
                  <div className="relative aspect-4/3 overflow-hidden bg-neutral-200">
                    <Image
                      src={s.images[0]}
                      alt={s.titulo}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 350px"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex justify-center translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-neutral-800 shadow-md backdrop-blur">
                        Ver detalhes <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600">
                      {s.tipologia} · {s.area} m²
                    </span>
                    <h3 className="mt-2 font-semibold text-neutral-900 group-hover:text-emerald-700 transition-colors">
                      {s.titulo}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-500">
                      <MapPin size={13} className="text-neutral-400" />
                      {s.localizacao}
                    </p>
                    <p className="mt-2 text-base font-bold text-neutral-900">
                      {s.preco.toLocaleString()}{" "}
                      <span className="text-xs font-normal text-neutral-400">
                        Kz/mês
                      </span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
