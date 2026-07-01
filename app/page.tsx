"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  ChevronUp,
  ExternalLink,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  Star,
  X
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  brand,
  aboutHighlights,
  differentials,
  exams,
  faq,
  heroImages,
  labServices,
  manager,
  promotions,
  specialties,
  units,
  testimonials,
  weekDays,
  weeklyAgenda,
  type WeeklyAgendaItem
} from "@/lib/content";
import { supabase } from "@/lib/supabase";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } }
};

const nav = [
  ["Home", "inicio"],
  ["Quem Somos", "quem-somos"],
  ["Unidades", "unidades"],
  ["Especialidades", "especialidades"],
  ["Laboratorio", "laboratorio"],
  ["Contato", "contato"]
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [specialty, setSpecialty] = useState("Todas");
  const [examCategory, setExamCategory] = useState("Todos");
  const [agendaItems, setAgendaItems] = useState<WeeklyAgendaItem[]>(weeklyAgenda);

  const examCategories = useMemo(() => ["Todos", ...Array.from(new Set(exams.map((exam) => exam.category)))], []);
  const filteredExams = examCategory === "Todos" ? exams : exams.filter((exam) => exam.category === examCategory);
  const agendaByDay = useMemo(
    () =>
      weekDays.map((day) => ({
        day,
        item: agendaItems.find((item) => item.day === day && item.active !== false)
      })),
    [agendaItems]
  );

  useEffect(() => {
    async function loadAgenda() {
      if (!supabase) return;
      const { data, error } = await supabase.from("weekly_schedule").select("*").eq("is_active", true);
      if (error || !data) return;
      setAgendaItems(
        data.map((item) => ({
          id: item.id,
          day: item.day_of_week,
          name: item.professional_name,
          specialty: item.specialty,
          time: item.schedule_time,
          photo: item.photo_url || "",
          description: item.description || "",
          active: item.is_active,
          sortOrder: weekDays.indexOf(item.day_of_week)
        }))
      );
    }
    loadAgenda();
  }, []);

  return (
    <main className="light-site brand-shell min-h-screen text-biolab-graphite">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-biolab-black/5 bg-white/92 shadow-[0_10px_35px_rgba(22,17,17,0.08)] backdrop-blur-2xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#inicio" className="flex items-center gap-3">
            <Image src="/biolab-logo.png" alt="Biolab Laboratorio e Clinica" width={220} height={96} className="h-16 w-auto object-contain" priority />
          </a>
          <nav className="hidden items-center gap-8 lg:flex">
            {nav.map(([item, href]) => (
              <a key={item} href={`#${href}`} className="text-sm font-semibold text-biolab-graphite transition hover:text-biolab-red">
                {item}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/admin" className="rounded-full border border-biolab-red/70 px-5 py-3 text-sm font-bold text-biolab-red transition hover:bg-biolab-red hover:text-white">
              Painel
            </Link>
            <a href="#contato" className="rounded-full bg-biolab-red px-5 py-3 text-sm font-bold text-white shadow-premium transition hover:bg-biolab-wine">
              Agendar
            </a>
          </div>
          <button aria-label="Abrir menu" onClick={() => setMenuOpen(true)} className="grid h-11 w-11 place-items-center rounded-full border border-biolab-black/10 text-biolab-graphite lg:hidden">
            <Menu />
          </button>
        </div>
        {menuOpen && (
          <div className="fixed inset-0 z-50 bg-white p-6 lg:hidden">
            <div className="flex items-center justify-between">
              <Image src="/biolab-logo.png" alt="Biolab" width={210} height={92} className="h-16 w-auto object-contain" />
              <button aria-label="Fechar menu" onClick={() => setMenuOpen(false)} className="grid h-11 w-11 place-items-center rounded-full border border-biolab-black/10 text-biolab-graphite">
                <X />
              </button>
            </div>
            <div className="mt-12 grid gap-4">
              {nav.map(([item, href]) => (
                <a key={item} onClick={() => setMenuOpen(false)} href={`#${href}`} className="border-b border-biolab-black/10 py-4 text-2xl font-bold text-biolab-graphite">
                  {item}
                </a>
              ))}
              <Link href="/admin" className="mt-4 rounded-full bg-biolab-red px-5 py-4 text-center font-bold text-white">
                Acessar painel
              </Link>
            </div>
          </div>
        )}
      </header>

      <section id="inicio" className="relative min-h-screen overflow-hidden pt-24">
        <Image src={heroImages.team} alt="Equipe medica Biolab" fill className="object-cover object-center opacity-20" priority sizes="100vw" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.97)_0%,rgba(255,255,255,0.88)_48%,rgba(255,255,255,0.58)_100%)]" />
        <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-10 px-4 pb-12 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
          <motion.div initial="hidden" animate="show" variants={fadeUp} className="max-w-3xl">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/14 bg-white/8 px-4 py-2 text-sm font-semibold text-white backdrop-blur-xl">
              <span className="h-2.5 w-2.5 rounded-full bg-biolab-red shadow-[0_0_20px_rgba(255,31,47,0.9)]" />
              Laboratorio, clinica e diagnostico integrado
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-[1.02] text-biolab-black sm:text-6xl lg:text-7xl">
              Excelencia em <span className="text-biolab-red">Diagnostico</span> e Atendimento Humanizado.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-biolab-graphite/72 sm:text-xl">
              Mais de 17 anos conectando consultas, exames e resultados em uma experiencia de cuidado organizada, acessivel e profundamente humana.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="#agenda" className="inline-flex items-center justify-center gap-3 rounded-full bg-biolab-red px-7 py-4 font-bold text-white shadow-premium transition hover:bg-biolab-wine">
                <CalendarDays size={20} /> Agendar Atendimento
              </a>
              <a href={brand.whatsapp} className="inline-flex items-center justify-center gap-3 rounded-full border border-biolab-black/10 bg-white px-7 py-4 font-bold text-biolab-graphite shadow-[0_18px_45px_rgba(22,17,17,0.08)] backdrop-blur-xl transition hover:border-biolab-red hover:text-biolab-red">
                <MessageCircle className="text-biolab-red" size={20} /> Falar no WhatsApp
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative hidden lg:block">
            <div className="glass red-glow overflow-hidden rounded-[2rem] p-3">
              <Image src={heroImages.team} alt="Profissionais de saude Biolab" width={760} height={880} className="h-[610px] w-full rounded-[1.5rem] object-cover" priority />
            </div>
            {["Precisao", "Tecnologia", "Confiança"].map((label, index) => (
              <motion.div
                key={label}
                animate={{ y: [0, -12, 0] }}
                transition={{ repeat: Infinity, duration: 3 + index, ease: "easeInOut" }}
                className="glass absolute right-[-18px] rounded-2xl px-5 py-4 text-sm font-bold text-biolab-graphite"
                style={{ top: `${18 + index * 24}%` }}
              >
                {label}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Section id="quem-somos" eyebrow="Quem Somos" title="Uma rede de cuidado completa, acessivel e acolhedora">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="glass rounded-3xl p-7 sm:p-9">
            <p className="text-xl leading-9 text-white/76">
              A Biolab Laboratorio & Clinica e uma rede de clinicas medicas com mais de 17 anos de atuacao, criada para oferecer consultas e exames a precos acessiveis em um so lugar. Cada paciente e recebido com cuidado personalizado, em unidades particulares completas, confortaveis e preparadas para uma jornada de saude mais simples, humana e confiavel.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {aboutHighlights.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/8 p-4 font-bold text-white/82">
                  <BadgeCheck className="text-biolab-red" size={20} /> {item}
                </div>
              ))}
            </div>
          </div>
          <article className="overflow-hidden rounded-3xl border border-biolab-black/10 bg-white shadow-[0_22px_70px_rgba(22,17,17,0.08)]">
            <div className="relative h-[360px] bg-biolab-red/5 sm:h-[430px]">
              <Image src={manager.photo} alt={manager.name} fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 45vw" />
            </div>
            <div className="p-7 sm:p-8">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-biolab-red">Gestao</p>
              <h3 className="mt-2 text-3xl font-black text-biolab-graphite">{manager.name}</h3>
              <p className="mt-1 font-bold text-biolab-graphite/72">{manager.role}</p>
              <p className="mt-4 max-w-xl leading-7 text-biolab-graphite/66">{manager.description}</p>
            </div>
          </article>
        </div>
      </Section>

      <section className="red-band relative overflow-hidden border-y border-biolab-red/10 bg-biolab-red px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm font-black uppercase tracking-[0.24em] text-white/70">Frase institucional</p>
          <h2 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">{brand.institutionalPhrase}</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/78">
            Um compromisso diario com tecnologia, acolhimento e respeito por cada historia que chega ate a Biolab.
          </p>
        </div>
      </section>

      <Section id="unidades" eyebrow="Unidades" title="Presenca regional com atendimento proximo">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {units.map((unit) => (
            <article key={unit.city} className="overflow-hidden rounded-3xl border border-white/12 bg-white/[0.06]">
              <div className="relative h-52">
                <Image src={unit.image} alt={`Unidade Biolab ${unit.city}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 25vw" />
              </div>
              <div className="p-5">
                <h3 className="text-2xl font-black text-white">{unit.city}</h3>
                <p className="mt-3 min-h-12 text-sm leading-6 text-white/62">{unit.address}</p>
                <div className="mt-5 grid gap-3">
                  <a href={unit.mapUrl} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/14 px-4 py-3 text-sm font-black text-white transition hover:border-biolab-red">
                    <MapPin size={17} /> Ver no mapa
                  </a>
                  <a href={unit.whatsappUrl} className="inline-flex items-center justify-center gap-2 rounded-full bg-biolab-red px-4 py-3 text-sm font-black text-white transition hover:bg-biolab-wine">
                    <MessageCircle size={17} /> Falar no WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="diferenciais" eyebrow="Diferenciais" title="Cuidado premium com rotina de grande rede">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {differentials.map(([title, text, Icon]) => (
            <motion.article key={title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="glass group rounded-2xl p-6 transition hover:-translate-y-1 hover:border-biolab-red/60">
              <div className="mb-7 grid h-14 w-14 place-items-center rounded-2xl bg-biolab-red/15 text-biolab-red">
                <Icon size={25} />
              </div>
              <h3 className="text-xl font-black text-white">{title}</h3>
              <p className="mt-3 leading-7 text-white/66">{text}</p>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section id="agenda" eyebrow="Agenda da Semana" title="Agenda da Semana">
        <p className="-mt-6 mb-8 max-w-2xl text-lg leading-8 text-biolab-graphite/68">
          Confira os profissionais disponiveis nesta semana e agende seu atendimento.
        </p>
        <div className="flex snap-x gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-visible md:pb-0 xl:grid-cols-3">
          {agendaByDay.map(({ day, item }) => {
            const whatsappMessage = item
              ? `Olá, gostaria de agendar atendimento com ${item.name} na ${item.specialty} na ${day}.`
              : `Olá, gostaria de receber informações sobre a agenda da ${day}.`;
            const scheduleUrl = `${brand.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

            return (
            <article key={day} className="min-w-[82vw] snap-center overflow-hidden rounded-2xl border border-biolab-black/10 bg-white shadow-[0_18px_55px_rgba(22,17,17,0.08)] transition hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(255,31,47,0.14)] sm:min-w-[360px] md:min-w-0">
              <div className="relative h-56 bg-biolab-red/5">
                {item?.photo ? (
                  <Image src={item.photo} alt={item.name} fill className="object-cover object-top" sizes="(max-width: 768px) 80vw, 33vw" />
                ) : (
                  <div className="grid h-full place-items-center text-center font-black text-biolab-red">Agenda em breve</div>
                )}
                <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-sm font-black text-biolab-red shadow-[0_10px_30px_rgba(22,17,17,0.12)]">{day}</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-black text-biolab-graphite">{item?.name || "Agenda em breve"}</h3>
                <p className="mt-2 font-bold text-biolab-red">{item?.specialty || "Profissional a confirmar"}</p>
                <p className="mt-4 font-semibold text-biolab-graphite/70">{item?.time || "Novos horarios em organizacao"}</p>
                <a href={scheduleUrl} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-biolab-red px-5 py-3 font-black text-biolab-red transition hover:bg-biolab-red hover:text-white">
                  Agendar <ArrowRight size={18} />
                </a>
              </div>
            </article>
            );
          })}
        </div>
      </Section>

      <Section id="especialidades" eyebrow="Especialidades" title="Consultas medicas e cuidado multidisciplinar">
        <div className="mb-6 flex flex-wrap gap-3">
          {["Todas", ...specialties.map((item) => item.name)].map((item) => (
            <button key={item} onClick={() => setSpecialty(item)} className={`rounded-full px-4 py-2 text-sm font-bold transition ${specialty === item ? "bg-biolab-red text-white" : "bg-white/8 text-white/78 hover:bg-white/14"}`}>
              {item}
            </button>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {specialties
            .filter((item) => specialty === "Todas" || item.name === specialty)
            .map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.name} className="glass rounded-2xl p-6 transition hover:-translate-y-1 hover:border-biolab-red/60">
                  <Icon className="mb-6 text-biolab-red" size={28} />
                  <h3 className="text-2xl font-black text-white">{item.name}</h3>
                  <p className="mt-3 min-h-20 leading-7 text-white/64">{item.description}</p>
                  <a href={brand.whatsapp} className="mt-6 inline-flex items-center gap-2 rounded-full bg-biolab-red px-5 py-3 text-sm font-black text-white">
                    Agendar <ArrowRight size={17} />
                  </a>
                </article>
              );
            })}
        </div>
      </Section>

      <Section id="laboratorio" eyebrow="Laboratorio" title="Laboratorio completo para cuidar da sua saude">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[420px] overflow-hidden rounded-3xl border border-white/12">
            <Image src="https://biolablaboratorioclinico.com.br/wp-content/uploads/2023/07/Inserir-um-titulo.jpg" alt="Laboratorio Biolab" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 42vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-biolab-black via-biolab-black/45 to-transparent" />
            <div className="absolute bottom-0 p-7">
              <h3 className="text-3xl font-black text-white">Analises essenciais para diagnosticos mais precisos</h3>
              <p className="mt-4 leading-7 text-white/72">
                Exames laboratoriais de sangue, urina e fezes ajudam a avaliar glicose, lipideos, enzimas hepaticas, sinais de anemia, diabetes, infeccoes e outras condicoes de rotina.
              </p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {labServices.map(([service, Icon]) => (
              <div key={service} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] p-4 font-bold text-white/78">
                <Icon className="text-biolab-red" size={22} /> {service}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="exames" eyebrow="Exames" title="Busca rapida por categorias de exames">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass rounded-2xl p-6">
            <div className="mb-5 flex items-center gap-3 text-white/70">
              <Search size={20} /> Resultado online
            </div>
            <h3 className="text-3xl font-black text-white">Receba seu resultado com facilidade</h3>
            <p className="mt-4 leading-7 text-white/68">O link de consulta e editavel pelo painel administrativo para conectar a plataforma oficial de resultados.</p>
            <a href={brand.resultsUrl} className="mt-7 inline-flex items-center gap-3 rounded-full bg-biolab-red px-6 py-4 font-black text-white">
              Consultar Resultado <ExternalLink size={18} />
            </a>
          </div>
          <div>
            <div className="mb-5 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
              {examCategories.map((category) => (
                <button key={category} onClick={() => setExamCategory(category)} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition ${examCategory === category ? "bg-biolab-red text-white" : "border border-white/12 text-white/78 hover:border-biolab-red"}`}>
                  {category}
                </button>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredExams.map((exam) => {
                const Icon = exam.icon;
                return (
                  <article key={exam.name} className="rounded-2xl border border-white/12 bg-white/[0.055] p-5 transition hover:border-biolab-red/70">
                    <Icon className="mb-5 text-biolab-red" size={26} />
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-white/42">{exam.category}</p>
                    <h3 className="mt-2 text-xl font-black text-white">{exam.name}</h3>
                    <p className="mt-3 min-h-14 text-sm leading-6 text-white/65">{exam.description}</p>
                    <div className="mt-5 flex items-center justify-between gap-4">
                      <span className="rounded-full bg-white/8 px-3 py-2 text-xs font-bold text-white/78">{exam.result}</span>
                      <button className="text-sm font-black text-biolab-red">Saiba Mais</button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </Section>

      <section className="border-y border-white/10 bg-biolab-red py-10 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 text-center sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {["35k+ Pacientes", "120k+ Exames", "28 Especialistas", "10+ Anos"].map((metric) => (
            <motion.div key={metric} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl font-black">
              {metric}
            </motion.div>
          ))}
        </div>
      </section>

      <Section id="sobre" eyebrow="Como funciona" title="Da agenda ao resultado, tudo com rastreabilidade">
        <div className="grid gap-4 md:grid-cols-5">
          {["Agende", "Cadastro", "Atendimento", "Resultado", "Retorno Medico"].map((step, index) => (
            <div key={step} className="glass rounded-2xl p-5 text-center">
              <div className="mx-auto mb-5 grid h-12 w-12 place-items-center rounded-full bg-biolab-red text-lg font-black text-white">{index + 1}</div>
              <h3 className="font-black text-white">{step}</h3>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-3xl bg-white p-8 text-biolab-black">
            <h3 className="text-3xl font-black">Consultar Resultado Online</h3>
            <p className="mt-4 leading-7 text-biolab-graphite/72">O botao de resultados pode ser alterado pelo painel para conectar a plataforma atual da Biolab.</p>
            <a href={brand.resultsUrl} className="mt-7 inline-flex items-center gap-3 rounded-full bg-biolab-red px-6 py-4 font-black text-white">
              Consultar Resultado <ExternalLink size={18} />
            </a>
          </div>
          <div className="glass rounded-3xl p-8">
            <h3 className="text-2xl font-black text-white">Convenios</h3>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {["Convenio A", "Convenio B", "Convenio C", "Convenio D"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/8 p-5 text-center font-black text-white/76">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section id="promocoes" eyebrow="Promocoes, Blog e Galeria" title="Conteudo vivo para campanhas e credibilidade">
        <div className="grid gap-5 lg:grid-cols-2">
          {promotions.map((promo) => (
            <article key={promo.title} className="relative min-h-80 overflow-hidden rounded-3xl border border-white/12">
              <Image src={promo.image} alt={promo.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-biolab-black via-biolab-black/55 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="text-sm font-bold text-biolab-red">{promo.validity}</p>
                <h3 className="mt-2 text-3xl font-black text-white">{promo.title}</h3>
                <p className="mt-3 text-white/72">{promo.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {["Noticias de saude", "Galeria da clinica", "Bastidores do laboratorio"].map((title) => (
            <article key={title} className="glass rounded-2xl p-6">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-biolab-red">Editavel</p>
              <h3 className="mt-4 text-2xl font-black text-white">{title}</h3>
              <p className="mt-3 leading-7 text-white/64">Modulo preparado para imagem, texto, categoria, SEO automatico e atualizacao pelo painel.</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="depoimentos" eyebrow="Depoimentos" title="Prova social administravel com avaliacao em destaque">
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="glass rounded-2xl p-6">
              <div className="flex gap-1 text-biolab-red">
                {Array.from({ length: testimonial.stars }).map((_, index) => (
                  <Star key={index} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="mt-6 min-h-20 text-lg leading-8 text-white/74">{testimonial.text}</p>
              <div className="mt-7 flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-biolab-red text-lg font-black text-white">
                  {testimonial.name.slice(0, 1)}
                </div>
                <div>
                  <h3 className="font-black text-white">{testimonial.name}</h3>
                  <p className="text-sm text-white/50">Paciente Biolab</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="contato" eyebrow="Contato" title="Um ponto central para agenda, redes e atendimento">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="glass rounded-3xl p-7">
            <ContactLine icon={<Phone />} label={brand.phone} />
            <ContactLine icon={<MessageCircle />} label={brand.whatsappDisplay} href={brand.whatsapp} />
            <ContactLine icon={<Instagram />} label="@biolablaboratorioeclinica" href={brand.instagram} />
            <ContactLine icon={<MapPin />} label={brand.address} />
            <div className="mt-8 rounded-3xl border border-biolab-red/15 bg-biolab-red/5 p-6">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-biolab-red">Atendimento Biolab</p>
              <h3 className="mt-3 text-2xl font-black text-biolab-graphite">Encontre a unidade mais proxima</h3>
              <p className="mt-3 leading-7 text-biolab-graphite/66">
                Fale com a equipe para confirmar horarios, endereco da unidade desejada e disponibilidade de consultas ou exames.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a href={brand.whatsapp} className="inline-flex items-center justify-center gap-2 rounded-full bg-biolab-red px-5 py-3 font-black text-white transition hover:bg-biolab-wine">
                  <MessageCircle size={18} /> WhatsApp
                </a>
                <a href="#unidades" className="inline-flex items-center justify-center gap-2 rounded-full border border-biolab-red px-5 py-3 font-black text-biolab-red transition hover:bg-biolab-red hover:text-white">
                  <MapPin size={18} /> Ver unidades
                </a>
              </div>
            </div>
          </div>
          <form className="rounded-3xl bg-white p-7 text-biolab-black shadow-premium">
            <div className="grid gap-4 sm:grid-cols-2">
              <input className="rounded-2xl border border-biolab-black/10 px-4 py-4 outline-none focus:border-biolab-red" placeholder="Nome" />
              <input className="rounded-2xl border border-biolab-black/10 px-4 py-4 outline-none focus:border-biolab-red" placeholder="Telefone" />
            </div>
            <input className="mt-4 w-full rounded-2xl border border-biolab-black/10 px-4 py-4 outline-none focus:border-biolab-red" placeholder="E-mail" />
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <select className="rounded-2xl border border-biolab-black/10 px-4 py-4 outline-none focus:border-biolab-red" defaultValue="">
                <option value="" disabled>Unidade desejada</option>
                {units.map((unit) => <option key={unit.city}>{unit.city}</option>)}
              </select>
              <select className="rounded-2xl border border-biolab-black/10 px-4 py-4 outline-none focus:border-biolab-red" defaultValue="">
                <option value="" disabled>Especialidade desejada</option>
                {specialties.map((item) => <option key={item.name}>{item.name}</option>)}
              </select>
            </div>
            <textarea className="mt-4 h-36 w-full rounded-2xl border border-biolab-black/10 px-4 py-4 outline-none focus:border-biolab-red" placeholder="Como podemos ajudar?" />
            <button className="mt-4 w-full rounded-full bg-biolab-red px-6 py-4 font-black text-white transition hover:bg-biolab-wine">Enviar mensagem</button>
          </form>
        </div>
      </Section>

      <Section id="faq" eyebrow="FAQ" title="Perguntas frequentes">
        <div className="grid gap-3">
          {faq.map(([question, answer]) => (
            <details key={question} className="group rounded-2xl border border-white/12 bg-white/[0.055] p-5">
              <summary className="cursor-pointer list-none text-lg font-black text-white">{question}</summary>
              <p className="mt-3 leading-7 text-white/65">{answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <footer className="border-t border-white/10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <Image src="/biolab-logo.png" alt="Biolab" width={280} height={120} className="h-24 w-auto object-contain" />
            <p className="mt-5 max-w-md leading-7 text-white/62">{brand.tagline}</p>
          </div>
          <FooterGroup title="Links" items={["Quem Somos", "Unidades", "Especialidades", "Laboratorio", "Contato"]} />
          <FooterGroup title="Especialidades" items={specialties.slice(0, 4).map((item) => item.name)} />
          <div>
            <h3 className="font-black text-white">Redes sociais</h3>
            <a href={brand.instagram} className="mt-4 inline-flex items-center gap-2 text-white/68 transition hover:text-biolab-red">
              <Instagram size={18} /> Instagram
            </a>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-7xl text-sm text-white/45">Copyright 2026 Biolab Laboratorio e Clinica. Todos os direitos reservados.</p>
      </footer>

      <a href={brand.whatsapp} aria-label="WhatsApp" className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-biolab-red text-white shadow-premium">
        <MessageCircle />
      </a>
      <a href="#inicio" aria-label="Voltar ao topo" className="fixed bottom-24 right-7 z-40 grid h-11 w-11 place-items-center rounded-full border border-white/14 bg-biolab-black/75 text-white backdrop-blur-xl">
        <ChevronUp />
      </a>
    </main>
  );
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="mb-10 max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-biolab-red">{eyebrow}</p>
          <h2 className="mt-3 text-4xl font-black leading-tight text-white sm:text-5xl">{title}</h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function ContactLine({ icon, label, href }: { icon: React.ReactNode; label: string; href?: string }) {
  const content = (
    <div className="flex items-center gap-4 border-b border-white/10 py-4 text-white/78">
      <span className="text-biolab-red">{icon}</span>
      <span className="font-semibold">{label}</span>
    </div>
  );
  return href ? <a href={href}>{content}</a> : content;
}

function FooterGroup({ title, items }: { title: string; items: string[] }) {
  const anchors: Record<string, string> = {
    "Quem Somos": "quem-somos",
    Unidades: "unidades",
    Especialidades: "especialidades",
    Laboratorio: "laboratorio",
    Contato: "contato",
    Agenda: "agenda",
    Exames: "exames"
  };

  return (
    <div>
      <h3 className="font-black text-white">{title}</h3>
      <div className="mt-4 grid gap-3">
        {items.map((item) => (
          <a key={item} href={`#${anchors[item] || "especialidades"}`} className="text-white/62 transition hover:text-biolab-red">
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}
