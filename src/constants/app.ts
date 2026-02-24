import { CheckCircle2, Search, Users } from "lucide-react";
import { Usuario } from "../../@types/user";

export const Faq = [
  {
    q: "Como funciona a taxa da plataforma?",
    a: "A Arrenda Já cobra uma percentagem sobre o valor da renda no momento do pagamento. Esta taxa cobre a intermediação, o contrato digital, os recibos e o suporte. O valor exato é mostrado antes de confirmares o pagamento.",
  },
  {
    q: "Preciso de conta para ver imóveis?",
    a: "Não. Podes pesquisar e ver todos os anúncios sem conta. Para contactar proprietários, guardar favoritos ou fazer um arrendamento, precisas de te registar (gratuito).",
  },
  {
    q: "O contrato é válido legalmente?",
    a: "Sim. O contrato gerado na plataforma segue o regime do arrendamento urbano em Angola. Podes descarregar o PDF e usar para efeitos fiscais e oficiais.",
  },
  {
    q: "Como é feito o pagamento da renda?",
    a: "O pagamento é feito na Arrenda Já por cartão ou outros métodos disponíveis. O valor é reposto ao proprietário (menos a taxa da plataforma) e recebes o recibo na área de conta.",
  },
];

export const Steps = [
  {
    step: "01",
    title: "Pesquisa imóveis",
    icon: Search,
    text: "Filtra por localização, tipologia e preço. Vê fotos, descrição e localização no mapa. Guarda favoritos para comparar.",
  },
  {
    step: "02",
    title: "Contacta o proprietário",
    icon: Users,
    text: "Envia uma mensagem ou pedido de visita. O proprietário responde pela plataforma. Tudo fica registado e transparente.",
  },
  {
    step: "03",
    title: "Arrenda na plataforma",
    icon: CheckCircle2,
    text: "Formaliza o contrato digital e paga pela plataforma. Recebes contrato e recibos automaticamente na tua conta.",
  },
];

export const pagamentosHistorico = [
  {
    mes: "Fev 2025",
    valor: 450000,
    data: "01 Fev 2025",
    status: "pago",
    recibo: "REC-2025-02",
  },
  {
    mes: "Jan 2025",
    valor: 450000,
    data: "01 Jan 2025",
    status: "pago",
    recibo: "REC-2025-01",
  },
  {
    mes: "Dez 2024",
    valor: 450000,
    data: "01 Dez 2024",
    status: "pago",
    recibo: "REC-2024-12",
  },
  {
    mes: "Nov 2024",
    valor: 450000,
    data: "01 Nov 2024",
    status: "pago",
    recibo: "REC-2024-11",
  },
];

export const manutencao = [
  {
    id: "MAN-003",
    descricao: "Fuga de água na torneira",
    data: "05 Fev 2025",
    status: "em_progresso",
  },
  {
    id: "MAN-002",
    descricao: "Lâmpada do corredor",
    data: "28 Jan 2025",
    status: "concluido",
  },
];

export const documentos = [
  {
    tipo: "Contrato de Arrendamento",
    data: "01 Jan 2024",
    size: "2.4 MB",
    id: "CONT-001",
  },
  {
    tipo: "Bilhete de Identidade",
    data: "15 Dez 2023",
    size: "1.2 MB",
    id: "BI-001",
  },
  {
    tipo: "Comprovativo de Rendimento",
    data: "20 Dez 2023",
    size: "890 KB",
    id: "REND-001",
  },
];

export const mensagens = [
  {
    de: "Administração",
    assunto: "Pagamento de condomínio - Fevereiro",
    data: "10 Fev 2025",
    lida: false,
  },
  {
    de: "Proprietário",
    assunto: "Renovação de contrato",
    data: "05 Fev 2025",
    lida: true,
  },
];

export const avisos = [
  {
    tipo: "agua",
    titulo: "Manutenção programada",
    descricao: "Corte de água dia 15/03 das 8h às 14h",
    urgencia: "media",
  },
];

export const userData = {
  nome: "Carlos Mendes",
  localizacao: "Luanda, Angola",
  telefone: "+244 923 456 789",
  email: "carlos.mendes@email.ao",
};

export const arrendamentoAtivo = {
  id: "ARR-2024-001",
  imovel: "Apartamento T3 - Talatona",
  endereco: "Condomínio Jardins da Maianga, Talatona, Luanda",
  valorMensal: 450000, // Kz
  dataInicio: "01 Jan 2024",
  dataFim: "31 Dez 2024",
  proximoPagamento: "01 Mar 2025",
  valorProximo: 450000,
  proprietario: "Imobiliária Luanda Prime",
  telefoneProprietario: "+244 912 345 678",
};

export const proprietarioData = {
  nome: "Ana Silva",
  email: "ana.silva@email.ao",
  telefone: "+244 923 456 789",
};

export const financeiro = {
  receitaMensal: 1850000, // Kz
  receitaAnual: 20350000, // Kz
  crescimentoMensal: 12.5, // %
  taxaOcupacao: 87.5, // %
  pagamentosPendentes: 3,
  valorPendente: 950000, // Kz
};

export const imoveis = [
  {
    id: "1",
    titulo: "T3 Talatona Premium",
    endereco: "Talatona, Luanda",
    tipo: "Apartamento",
    valor: 550000,
    status: "ocupado",
    inquilino: "Carlos Mendes",
    visualizacoes: 234,
    contactos: 12,
    proximoPagamento: "01 Mar 2025",
    imagem:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&q=80",
  },
  {
    id: "2",
    titulo: "Vivenda T4 Benfica",
    endereco: "Benfica, Luanda",
    tipo: "Vivenda",
    valor: 900000,
    status: "ocupado",
    inquilino: "Maria Santos",
    visualizacoes: 189,
    contactos: 8,
    proximoPagamento: "05 Mar 2025",
    imagem:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400&q=80",
  },
  {
    id: "3",
    titulo: "T2 Centro Luanda",
    endereco: "Maianga, Luanda",
    tipo: "Apartamento",
    valor: 400000,
    status: "disponivel",
    inquilino: null,
    visualizacoes: 456,
    contactos: 23,
    proximoPagamento: null,
    imagem:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&q=80",
  },
  {
    id: "4",
    titulo: "T1 Miramar",
    endereco: "Miramar, Luanda",
    tipo: "Apartamento",
    valor: 350000,
    status: "manutencao",
    inquilino: null,
    visualizacoes: 0,
    contactos: 0,
    proximoPagamento: null,
    imagem:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&q=80",
  },
];

export const pedidosContacto = [
  {
    id: "1",
    nome: "João Costa",
    imovel: "T2 Centro Luanda",
    mensagem: "Gostaria de agendar visita para este fim de semana",
    data: "10 Fev 2025",
    prioridade: "alta",
    respondido: false,
  },
  {
    id: "2",
    nome: "Paula Fernandes",
    imovel: "T2 Centro Luanda",
    mensagem: "Aceita animais de estimação?",
    data: "09 Fev 2025",
    prioridade: "media",
    respondido: false,
  },
  {
    id: "3",
    nome: "Roberto Silva",
    imovel: "T3 Talatona Premium",
    mensagem: "Tem garagem disponível?",
    data: "08 Fev 2025",
    prioridade: "baixa",
    respondido: true,
  },
];

export const manutencaoPendente = [
  {
    imovel: "T3 Talatona Premium",
    descricao: "Ar condicionado com problema",
    urgencia: "media",
  },
  { imovel: "T1 Miramar", descricao: "Pintura geral", urgencia: "baixa" },
];

export const receitaMensal = [
  { mes: "Set", valor: 1650000 },
  { mes: "Out", valor: 1750000 },
  { mes: "Nov", valor: 1650000 },
  { mes: "Dez", valor: 1850000 },
  { mes: "Jan", valor: 1900000 },
  { mes: "Fev", valor: 1850000 },
];

export const users: Usuario[] = [];

export const AuthUserKey = "@auth:users";
export const AuthUserLogedKey = "@auth:user:loged";
