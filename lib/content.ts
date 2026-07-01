import {
  Activity,
  BadgeCheck,
  CalendarCheck,
  Building2,
  Clock3,
  Droplets,
  Eye,
  FlaskConical,
  HeartPulse,
  Microscope,
  Pill,
  ScanHeart,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Syringe,
  TestTube2,
  UsersRound
} from "lucide-react";

export const brand = {
  name: "Biolab Laboratorio e Clinica",
  title: "Biolab Laboratorio e Clinica",
  tagline: "Excelencia em diagnostico e atendimento humanizado.",
  institutionalPhrase: "Muito mais que cuidar, e amor a sua vida.",
  instagram: "https://www.instagram.com/biolablaboratorioeclinica/",
  whatsapp: "https://wa.me/5575999604347",
  whatsappDisplay: "(75) 9 9960-4347",
  facebook: "#",
  resultsUrl: "#",
  address: "Endereco editavel por unidade no painel administrativo",
  phone: "(75) 3278-2434",
  email: "contato@biolab.local"
};

export const heroImages = {
  lab: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1800&q=85",
  team: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=85",
  clinic: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1400&q=85"
};

export const aboutHighlights = [
  "Mais de 17 anos de atuacao",
  "Atendimento humanizado",
  "Consultas e exames em um so lugar",
  "Estrutura confortavel",
  "Precos acessiveis"
];

export const manager = {
  name: "Dra. Aretua Pereira",
  role: "Biomedica / Gestora",
  photo: "https://biolablaboratorioclinico.com.br/wp-content/uploads/2023/07/WhatsApp-Image-2022-06-28-at-10.03.10.jpeg",
  description:
    "A frente da Biolab, conduz uma rede de cuidado que une precisao laboratorial, acolhimento e gestao orientada a uma experiencia de saude mais humana."
};

export const units = [
  {
    city: "Cicero Dantas",
    address: "Endereco editavel no painel",
    image: "https://biolablaboratorioclinico.com.br/wp-content/uploads/2023/07/cicero-dantas-150x150.png",
    mapUrl: "#",
    whatsappUrl: brand.whatsapp
  },
  {
    city: "Antas",
    address: "Endereco editavel no painel",
    image: "https://biolablaboratorioclinico.com.br/wp-content/uploads/2023/07/BIOLAB-ANTAS-150x150-1.jpeg",
    mapUrl: "#",
    whatsappUrl: brand.whatsapp
  },
  {
    city: "Novo Triunfo",
    address: "Endereco editavel no painel",
    image: "https://biolablaboratorioclinico.com.br/wp-content/uploads/2023/07/BIOLAB-NOVO-TRIUNFO-150x150.jpg",
    mapUrl: "#",
    whatsappUrl: brand.whatsapp
  },
  {
    city: "Paulo Afonso",
    address: "Endereco editavel no painel",
    image: "https://biolablaboratorioclinico.com.br/wp-content/uploads/2023/07/paulo-afonso-2-150x150.jpeg",
    mapUrl: "#",
    whatsappUrl: brand.whatsapp
  }
];

export const differentials = [
  ["Atendimento humanizado", "Fluxos acolhedores, equipe preparada e orientacao clara em cada etapa.", HeartPulse],
  ["Resultados rapidos", "Processos inteligentes para reduzir espera sem comprometer a seguranca.", Clock3],
  ["Equipamentos modernos", "Ambiente tecnico preparado para diagnosticos consistentes.", Microscope],
  ["Equipe especializada", "Profissionais alinhados a boas praticas clinicas e laboratoriais.", UsersRound],
  ["Precisao nos exames", "Rastreabilidade, organizacao e controle em todo o ciclo analitico.", ShieldCheck],
  ["Excelencia no cuidado", "Experiencia premium da recepcao ao retorno medico.", BadgeCheck]
] as const;

export type WeeklyAgendaItem = {
  id?: string;
  day: string;
  name: string;
  specialty: string;
  time: string;
  photo: string;
  description?: string;
  active?: boolean;
  sortOrder?: number;
};

export const weekDays = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

export const weeklyAgenda: WeeklyAgendaItem[] = [
  { day: "Segunda", name: "Dra. Carolina Mendes", specialty: "Ginecologista", time: "08:00 às 17:00", photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80", active: true, sortOrder: 0 },
  { day: "Terça", name: "Dr. João Victor", specialty: "Clínico Geral", time: "08:00 às 17:00", photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=500&q=80", active: true, sortOrder: 1 },
  { day: "Quarta", name: "Dra. Juliana Silva", specialty: "Pediatra", time: "08:00 às 17:00", photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=500&q=80", active: true, sortOrder: 2 },
  { day: "Quinta", name: "Dr. Marcos Andrade", specialty: "Cardiologista", time: "08:00 às 17:00", photo: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=500&q=80", active: true, sortOrder: 3 },
  { day: "Sexta", name: "Dra. Ana Beatriz", specialty: "Nutricionista", time: "08:00 às 17:00", photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80", active: true, sortOrder: 4 },
  { day: "Sábado", name: "Equipe Biolab", specialty: "Coleta Especial", time: "07:00 às 12:00", photo: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=500&q=80", active: true, sortOrder: 5 }
];

export const specialties = [
  { name: "Clinica Geral", description: "Acompanhamento amplo, diagnostico inicial e encaminhamento seguro quando necessario.", icon: Stethoscope },
  { name: "Endocrinologista", description: "Cuidado com hormonios, metabolismo, diabetes, tireoide e obesidade.", icon: ScanHeart },
  { name: "Dermatologista", description: "Diagnostico, prevencao e tratamento de pele, cabelos, unhas e mucosas.", icon: Sparkles },
  { name: "Gastroenterologista", description: "Atencao especializada para estomago, intestino, figado e sistema digestivo.", icon: Pill },
  { name: "Ginecologista", description: "Saude da mulher em todas as fases, com cuidado preventivo e acolhedor.", icon: HeartPulse },
  { name: "Medico do Trabalho", description: "Consultas, exames ocupacionais e avaliacao clinica para empresas e colaboradores.", icon: Building2 },
  { name: "Oftalmologista", description: "Avaliacao da visao, prevencao e tratamento de doencas oculares.", icon: Eye },
  { name: "Ortopedista", description: "Cuidado com ossos, articulacoes, musculos, ligamentos, lesoes e traumas.", icon: ShieldCheck },
  { name: "Psicologa", description: "Acolhimento e acompanhamento dos processos emocionais e comportamentais.", icon: UsersRound },
  { name: "Psiquiatra", description: "Diagnostico e tratamento medico de transtornos mentais, com conduta individualizada.", icon: Activity },
  { name: "Ultrassonografia", description: "Imagem diagnostica por ultrassom para visualizacao em tempo real.", icon: Microscope }
];

export const labServices = [
  ["Exames de sangue", Droplets],
  ["Exames de urina", FlaskConical],
  ["Exames de fezes", TestTube2],
  ["Glicemia", Activity],
  ["Colesterol", HeartPulse],
  ["Lipidios", ScanHeart],
  ["Enzimas hepaticas", Pill],
  ["Exames para anemia", Syringe],
  ["Exames para diabetes", Activity],
  ["Exames para infeccoes", ShieldCheck],
  ["Exames de rotina", CalendarCheck]
] as const;

export const exams = [
  { category: "Sangue", name: "Hemograma completo", result: "Ate 24h", description: "Avaliacao ampla das celulas sanguineas.", icon: TestTube2 },
  { category: "Bioquimica", name: "Glicemia e perfil lipidico", result: "Ate 24h", description: "Indicadores essenciais para acompanhamento metabolico.", icon: Activity },
  { category: "Hormonal", name: "TSH, T3 e T4", result: "1 a 3 dias", description: "Exames para suporte ao diagnostico tireoidiano.", icon: Sparkles },
  { category: "Imagem", name: "Ultrassonografia", result: "Conforme agenda", description: "Exame de imagem com atendimento agendado.", icon: Stethoscope },
  { category: "Preventivo", name: "Check-up Biolab", result: "Plano personalizado", description: "Pacotes para prevencao e rotina clinica.", icon: CalendarCheck },
  { category: "Microbiologia", name: "Urocultura", result: "2 a 4 dias", description: "Analise para identificacao microbiologica.", icon: FlaskConical }
];

export const promotions = [
  { title: "Check-up Essencial", description: "Pacote preventivo com exames de rotina selecionados.", validity: "Validade editavel", image: heroImages.clinic },
  { title: "Saude da Mulher", description: "Agenda especial para acompanhamento ginecologico.", validity: "Validade editavel", image: heroImages.team }
];

export const testimonials = [
  { name: "Ana Carla", text: "Atendimento cuidadoso, rapido e muito organizado.", stars: 5 },
  { name: "Joao Victor", text: "Equipe excelente. Recebi orientacao clara em todo o processo.", stars: 5 },
  { name: "Patricia Gomes", text: "Clinica moderna, limpa e com resultado entregue no prazo.", stars: 5 }
];

export const faq = [
  ["Preciso agendar exames?", "Alguns exames podem ser feitos por ordem de chegada; consultas, imagem e campanhas devem ser agendadas."],
  ["Como recebo meus resultados?", "O link de resultados online pode ser definido no painel administrativo e exibido em destaque no site."],
  ["O site aceita convenios?", "Os convenios podem ser cadastrados e atualizados pelo painel."],
  ["Como altero a agenda da semana?", "Basta entrar no painel, editar dia, profissional, especialidade, horario e foto."]
];
