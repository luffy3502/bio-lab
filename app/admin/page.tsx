"use client";

import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Building2,
  FileText,
  FlaskConical,
  ImageIcon,
  LayoutDashboard,
  LogIn,
  Newspaper,
  Plus,
  Save,
  Settings,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Trash2,
  UsersRound
} from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { hasSupabase, supabase } from "@/lib/supabase";
import { brand, labServices, manager, specialties, units, weekDays, weeklyAgenda, type WeeklyAgendaItem } from "@/lib/content";

const loginSchema = z.object({
  email: z.string().email("Informe um e-mail valido"),
  password: z.string().min(6, "Use ao menos 6 caracteres")
});

type LoginFields = z.infer<typeof loginSchema>;

const modules = [
  ["Banner", "Textos, imagens, CTAs e resultado online", Sparkles],
  ["Quem Somos", "Texto institucional e destaques da rede", FileText],
  ["Frase institucional", "Mensagem emocional da marca", Sparkles],
  ["Gestora", "Foto, nome, cargo e descricao institucional", ShieldCheck],
  ["Unidades", "Cidades, fotos, enderecos, mapas e WhatsApp", Building2],
  ["Agenda Semanal", "Dia, profissional, foto, especialidade e horario", CalendarDays],
  ["Medicos", "Cadastro de profissionais e vinculo de especialidades", Stethoscope],
  ["Exames", "Categorias, descricoes, tempo de resultado e icones", FlaskConical],
  ["Laboratorio", "Servicos laboratoriais e texto explicativo", FlaskConical],
  ["Contatos", "Telefone, WhatsApp, redes, mapa e horarios", Settings],
  ["Promocoes", "Imagem, titulo, descricao, validade e botao", ShieldCheck],
  ["Convenios", "Logos e ordem do carrossel", UsersRound],
  ["Blog", "Noticias, categorias, SEO e imagem destacada", Newspaper],
  ["Galeria", "Recepcao, consultorios, equipamentos e laboratorio", ImageIcon],
  ["Depoimentos", "Nome, foto, comentario e estrelas", FileText],
  ["Contato", "WhatsApp, redes, mapa, horarios e rodape", Settings]
] as const;

export default function AdminPage() {
  const [logged, setLogged] = useState(false);
  const [active, setActive] = useState("Agenda Semanal");
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginFields>({ resolver: zodResolver(loginSchema) });

  if (!logged) {
    return (
      <main className="light-site brand-shell grid min-h-screen place-items-center px-4 py-10 text-biolab-graphite">
        <section className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-biolab-black/10 bg-white/86 shadow-premium backdrop-blur-2xl lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-80 p-8">
            <Image src="/biolab-logo.png" alt="Biolab" width={300} height={132} className="h-28 w-auto object-contain" priority />
            <h1 className="mt-16 text-4xl font-black leading-tight text-biolab-graphite">Painel administrativo Biolab</h1>
            <p className="mt-4 leading-7 text-biolab-graphite/68">
              Estrutura preparada para Supabase, conteudo editavel e operacao diaria sem programacao.
            </p>
            <div className="absolute bottom-8 left-8 right-8 rounded-2xl border border-biolab-red/20 bg-biolab-red/8 p-5 text-sm font-semibold text-biolab-graphite/76">
              {hasSupabase ? "Supabase configurado. O painel pode ser conectado aos dados reais." : "Configure .env.local para ativar leitura e gravacao no Supabase."}
            </div>
          </div>
          <form onSubmit={handleSubmit(() => setLogged(true))} className="bg-white p-8 text-biolab-black lg:p-12">
            <div className="mb-8 grid h-14 w-14 place-items-center rounded-2xl bg-biolab-red text-white">
              <LogIn />
            </div>
            <h2 className="text-3xl font-black">Entrar</h2>
            <p className="mt-3 text-biolab-graphite/68">Use as credenciais cadastradas no Supabase Auth quando a integracao estiver ativa.</p>
            <label className="mt-8 block text-sm font-black">E-mail</label>
            <input {...register("email")} className="mt-2 w-full rounded-2xl border border-biolab-black/10 px-4 py-4 outline-none focus:border-biolab-red" placeholder="admin@biolab.com" />
            {errors.email && <p className="mt-2 text-sm font-bold text-biolab-red">{errors.email.message}</p>}
            <label className="mt-5 block text-sm font-black">Senha</label>
            <input {...register("password")} type="password" className="mt-2 w-full rounded-2xl border border-biolab-black/10 px-4 py-4 outline-none focus:border-biolab-red" placeholder="******" />
            {errors.password && <p className="mt-2 text-sm font-bold text-biolab-red">{errors.password.message}</p>}
            <button className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-biolab-red px-6 py-4 font-black text-white transition hover:bg-biolab-wine">
              Acessar painel
            </button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="light-site brand-shell min-h-screen text-biolab-graphite">
      <div className="grid min-h-screen lg:grid-cols-[300px_1fr]">
        <aside className="border-r border-biolab-black/10 bg-white/90 p-5 shadow-[12px_0_40px_rgba(22,17,17,0.06)] backdrop-blur-2xl">
          <div className="flex items-center justify-between">
            <Image src="/biolab-logo.png" alt="Biolab" width={220} height={96} className="h-16 w-auto object-contain" />
          </div>
          <nav className="mt-8 grid gap-2">
            {modules.map(([label, description, Icon]) => (
              <button
                key={label}
                onClick={() => setActive(label)}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${active === label ? "bg-biolab-red text-white" : "text-biolab-graphite/68 hover:bg-biolab-red/8 hover:text-biolab-red"}`}
              >
                <Icon size={18} />
                <span>
                  <span className="block text-sm font-black">{label}</span>
                  <span className="block text-xs opacity-70">{description}</span>
                </span>
              </button>
            ))}
          </nav>
        </aside>
        <section className="p-4 sm:p-8">
          <header className="mb-8 flex flex-col gap-4 rounded-3xl border border-biolab-black/10 bg-white/86 p-6 shadow-[0_18px_55px_rgba(22,17,17,0.08)] backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.2em] text-biolab-red">
                <LayoutDashboard size={17} /> Dashboard
              </p>
              <h1 className="mt-3 text-4xl font-black">{active}</h1>
              <p className="mt-2 text-biolab-graphite/62">Alteracoes preparadas para persistir no banco e refletir imediatamente no site.</p>
            </div>
            <button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 1800); }} className="inline-flex items-center justify-center gap-3 rounded-full bg-biolab-red px-6 py-4 font-black text-white transition hover:bg-biolab-wine">
              <Save size={18} /> Salvar alteracoes
            </button>
          </header>

          {saved && (
            <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-6 rounded-2xl border border-biolab-red/40 bg-biolab-red/10 p-4 font-bold text-biolab-red">
              Conteudo salvo na interface. Conecte as tabelas Supabase para persistencia real.
            </motion.div>
          )}

          <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
            <div className="rounded-3xl border border-biolab-black/10 bg-white/86 p-6 shadow-[0_18px_55px_rgba(22,17,17,0.08)] backdrop-blur-xl">
              {active === "Agenda Semanal" ? <AgendaEditor /> : <GenericEditor active={active} />}
            </div>
            <aside className="rounded-3xl border border-biolab-black/10 bg-white/86 p-6 shadow-[0_18px_55px_rgba(22,17,17,0.08)] backdrop-blur-xl">
              <h2 className="text-2xl font-black">Status tecnico</h2>
              <div className="mt-6 grid gap-3">
                {[
                  ["Supabase", hasSupabase ? "Configurado" : "Pendente"],
                  ["SEO", "Ativo"],
                  ["Open Graph", "Ativo"],
                  ["Schema.org", "Ativo"],
                  ["LGPD", "Pagina criada"],
                  ["Robots e sitemap", "Criados"]
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between rounded-2xl bg-biolab-red/5 px-4 py-3">
                    <span className="text-biolab-graphite/64">{label}</span>
                    <span className="font-black text-biolab-red">{value}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm leading-6 text-biolab-graphite/56">
                Tabelas sugeridas: site_settings, units, managers, lab_services, weekly_schedule, doctors, specialties, exams, promotions, insurance_partners, posts, gallery_items e testimonials.
              </p>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}

function AgendaEditor() {
  const emptyForm: WeeklyAgendaItem = {
    day: "Segunda",
    name: "",
    specialty: "",
    time: "",
    photo: "",
    description: "",
    active: true
  };
  const [items, setItems] = useState<WeeklyAgendaItem[]>(weeklyAgenda);
  const [form, setForm] = useState<WeeklyAgendaItem>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadAgenda() {
      if (!supabase) return;
      const { data, error } = await supabase.from("weekly_schedule").select("*").order("day_of_week", { ascending: true });
      if (error || !data) {
        setMessage("Nao foi possivel carregar o Supabase. Usando dados locais.");
        return;
      }
      setItems(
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
        })).sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
      );
    }
    loadAgenda();
  }, []);

  function editItem(item: WeeklyAgendaItem) {
    setEditingId(item.id || `${item.day}-${item.name}`);
    setForm({ ...item });
  }

  async function deleteItem(item: WeeklyAgendaItem) {
    const localId = item.id || `${item.day}-${item.name}`;
    if (supabase && item.id) {
      const { error } = await supabase.from("weekly_schedule").delete().eq("id", item.id);
      if (error) {
        setMessage("Erro ao excluir no Supabase.");
        return;
      }
    }
    setItems((current) => current.filter((entry) => (entry.id || `${entry.day}-${entry.name}`) !== localId));
    setMessage("Profissional excluido da agenda.");
  }

  async function saveItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const sortOrder = weekDays.indexOf(form.day);
    const payload = {
      day_of_week: form.day,
      professional_name: form.name,
      specialty: form.specialty,
      schedule_time: form.time,
      photo_url: form.photo,
      description: form.description || "",
      is_active: form.active !== false
    };

    if (supabase) {
      const query = editingId && form.id
        ? supabase.from("weekly_schedule").update(payload).eq("id", form.id).select().single()
        : supabase.from("weekly_schedule").insert(payload).select().single();
      const { data, error } = await query;
      if (error || !data) {
        setMessage("Erro ao salvar no Supabase. Confira a tabela weekly_schedule.");
        return;
      }
      const savedItem: WeeklyAgendaItem = {
        id: data.id,
        day: data.day_of_week,
        name: data.professional_name,
        specialty: data.specialty,
        time: data.schedule_time,
        photo: data.photo_url || "",
        description: data.description || "",
        active: data.is_active,
        sortOrder: weekDays.indexOf(data.day_of_week)
      };
      setItems((current) => {
        const filtered = current.filter((entry) => entry.id !== savedItem.id);
        return [...filtered, savedItem].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
      });
    } else {
      const localId = editingId || `${form.day}-${Date.now()}`;
      const savedItem = { ...form, id: localId, sortOrder };
      setItems((current) => {
        const filtered = current.filter((entry) => (entry.id || `${entry.day}-${entry.name}`) !== localId);
        return [...filtered, savedItem].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
      });
    }

    setForm(emptyForm);
    setEditingId(null);
    setMessage("Agenda semanal atualizada.");
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-black">Agenda Semanal</h2>
          <p className="mt-2 text-biolab-graphite/62">Cadastre, edite, desative ou exclua profissionais da semana.</p>
        </div>
        <button onClick={() => { setForm(emptyForm); setEditingId(null); }} className="inline-flex items-center justify-center gap-2 rounded-full bg-biolab-red px-5 py-3 font-black text-white">
          <Plus size={18} /> Adicionar profissional
        </button>
      </div>

      {message && <p className="mt-5 rounded-2xl bg-biolab-red/8 p-4 font-bold text-biolab-red">{message}</p>}

      <form onSubmit={saveItem} className="mt-6 grid gap-4 rounded-2xl border border-biolab-black/10 bg-biolab-red/5 p-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-black">
          Dia da semana
          <select value={form.day} onChange={(event) => setForm({ ...form, day: event.target.value })} className="rounded-xl border border-biolab-black/10 bg-white px-3 py-3 font-semibold outline-none focus:border-biolab-red">
            {weekDays.map((day) => <option key={day}>{day}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-black">
          Nome
          <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="rounded-xl border border-biolab-black/10 bg-white px-3 py-3 font-semibold outline-none focus:border-biolab-red" />
        </label>
        <label className="grid gap-2 text-sm font-black">
          Especialidade
          <input required value={form.specialty} onChange={(event) => setForm({ ...form, specialty: event.target.value })} className="rounded-xl border border-biolab-black/10 bg-white px-3 py-3 font-semibold outline-none focus:border-biolab-red" />
        </label>
        <label className="grid gap-2 text-sm font-black">
          Horario
          <input required value={form.time} onChange={(event) => setForm({ ...form, time: event.target.value })} className="rounded-xl border border-biolab-black/10 bg-white px-3 py-3 font-semibold outline-none focus:border-biolab-red" placeholder="08:00 as 17:00" />
        </label>
        <label className="grid gap-2 text-sm font-black md:col-span-2">
          Foto
          <input value={form.photo} onChange={(event) => setForm({ ...form, photo: event.target.value })} className="rounded-xl border border-biolab-black/10 bg-white px-3 py-3 font-semibold outline-none focus:border-biolab-red" placeholder="URL da imagem" />
        </label>
        <label className="grid gap-2 text-sm font-black md:col-span-2">
          Descricao curta opcional
          <textarea value={form.description || ""} onChange={(event) => setForm({ ...form, description: event.target.value })} className="h-24 rounded-xl border border-biolab-black/10 bg-white px-3 py-3 font-semibold outline-none focus:border-biolab-red" />
        </label>
        <label className="flex items-center gap-3 rounded-xl bg-white px-3 py-3 text-sm font-black">
          <input type="checkbox" checked={form.active !== false} onChange={(event) => setForm({ ...form, active: event.target.checked })} className="h-5 w-5 accent-biolab-red" />
          Status ativo
        </label>
        <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-biolab-red px-5 py-3 font-black text-white">
          <Save size={18} /> {editingId ? "Salvar edicao" : "Cadastrar"}
        </button>
      </form>

      <div className="mt-6 grid gap-4">
        {items.map((item) => (
          <div key={item.id || `${item.day}-${item.name}`} className="grid gap-4 rounded-2xl border border-biolab-black/10 bg-white p-4 shadow-[0_14px_40px_rgba(22,17,17,0.06)] md:grid-cols-[88px_1fr_auto] md:items-center">
            <div className="relative h-20 w-20 overflow-hidden rounded-2xl bg-biolab-red/8">
              {item.photo ? <Image src={item.photo} alt={item.name} fill className="object-cover" sizes="80px" /> : <ImageIcon className="m-7 text-biolab-red" />}
            </div>
            <div>
              <p className="text-sm font-black uppercase text-biolab-red">{item.day} {item.active === false ? "Inativo" : "Ativo"}</p>
              <h3 className="mt-1 text-xl font-black">{item.name}</h3>
              <p className="font-semibold text-biolab-graphite/66">{item.specialty} | {item.time}</p>
              {item.description && <p className="mt-2 text-sm text-biolab-graphite/58">{item.description}</p>}
            </div>
            <div className="flex gap-2">
              <button onClick={() => editItem(item)} className="rounded-full border border-biolab-red px-4 py-2 font-black text-biolab-red">Editar</button>
              <button onClick={() => deleteItem(item)} className="grid h-11 w-11 place-items-center rounded-full bg-biolab-red text-white" aria-label="Excluir">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GenericEditor({ active }: { active: string }) {
  if (active === "Unidades") {
    return (
      <div>
        <h2 className="text-2xl font-black">Editor de Unidades</h2>
        <p className="mt-2 text-white/62">Fotos, enderecos, mapas e WhatsApp por cidade.</p>
        <div className="mt-6 grid gap-4">
          {units.map((unit) => (
            <div key={unit.city} className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 md:grid-cols-2">
              <input defaultValue={unit.city} className="rounded-xl border border-white/10 bg-biolab-black/60 px-3 py-3 text-white outline-none focus:border-biolab-red" />
              <input defaultValue={unit.address} className="rounded-xl border border-white/10 bg-biolab-black/60 px-3 py-3 text-white outline-none focus:border-biolab-red" />
              <input defaultValue={unit.image} className="rounded-xl border border-white/10 bg-biolab-black/60 px-3 py-3 text-white outline-none focus:border-biolab-red" />
              <input defaultValue={unit.mapUrl} className="rounded-xl border border-white/10 bg-biolab-black/60 px-3 py-3 text-white outline-none focus:border-biolab-red" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (active === "Gestora") {
    return (
      <div>
        <h2 className="text-2xl font-black">Dados da gestora</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <input defaultValue={manager.name} className="rounded-2xl border border-white/10 bg-biolab-black/60 px-4 py-4 text-white outline-none focus:border-biolab-red" />
          <input defaultValue={manager.role} className="rounded-2xl border border-white/10 bg-biolab-black/60 px-4 py-4 text-white outline-none focus:border-biolab-red" />
          <input defaultValue={manager.photo} className="rounded-2xl border border-white/10 bg-biolab-black/60 px-4 py-4 text-white outline-none focus:border-biolab-red md:col-span-2" />
          <textarea defaultValue={manager.description} className="h-36 rounded-2xl border border-white/10 bg-biolab-black/60 px-4 py-4 text-white outline-none focus:border-biolab-red md:col-span-2" />
        </div>
      </div>
    );
  }

  if (active === "Especialidades") {
    return (
      <div>
        <h2 className="text-2xl font-black">Especialidades</h2>
        <div className="mt-6 grid gap-4">
          {specialties.map((item) => (
            <div key={item.name} className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 md:grid-cols-[0.7fr_1.3fr]">
              <input defaultValue={item.name} className="rounded-xl border border-white/10 bg-biolab-black/60 px-3 py-3 text-white outline-none focus:border-biolab-red" />
              <input defaultValue={item.description} className="rounded-xl border border-white/10 bg-biolab-black/60 px-3 py-3 text-white outline-none focus:border-biolab-red" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (active === "Laboratorio") {
    return (
      <div>
        <h2 className="text-2xl font-black">Servicos laboratoriais</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {labServices.map(([service]) => (
            <input key={service} defaultValue={service} className="rounded-xl border border-white/10 bg-biolab-black/60 px-3 py-3 text-white outline-none focus:border-biolab-red" />
          ))}
        </div>
      </div>
    );
  }

  if (active === "Contatos" || active === "Contato") {
    return (
      <div>
        <h2 className="text-2xl font-black">Contatos e resultado</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <input defaultValue={brand.phone} className="rounded-2xl border border-white/10 bg-biolab-black/60 px-4 py-4 text-white outline-none focus:border-biolab-red" />
          <input defaultValue={brand.whatsappDisplay} className="rounded-2xl border border-white/10 bg-biolab-black/60 px-4 py-4 text-white outline-none focus:border-biolab-red" />
          <input defaultValue={brand.whatsapp} className="rounded-2xl border border-white/10 bg-biolab-black/60 px-4 py-4 text-white outline-none focus:border-biolab-red" />
          <input defaultValue={brand.resultsUrl} className="rounded-2xl border border-white/10 bg-biolab-black/60 px-4 py-4 text-white outline-none focus:border-biolab-red" />
        </div>
      </div>
    );
  }

  if (active === "Quem Somos" || active === "Frase institucional") {
    return (
      <div>
        <h2 className="text-2xl font-black">{active}</h2>
        <textarea
          defaultValue={active === "Frase institucional" ? brand.institutionalPhrase : "A Biolab Laboratorio & Clinica e uma rede de clinicas medicas com mais de 17 anos de atuacao, com consultas e exames a precos acessiveis em um so lugar."}
          className="mt-6 h-44 w-full rounded-2xl border border-white/10 bg-biolab-black/60 px-4 py-4 text-white outline-none focus:border-biolab-red"
        />
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-black">Editor de {active}</h2>
      <p className="mt-2 text-white/62">Formulario modular pronto para conectar a tabela correspondente no Supabase.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <input defaultValue={active} className="rounded-2xl border border-white/10 bg-biolab-black/60 px-4 py-4 text-white outline-none focus:border-biolab-red" />
        <input defaultValue="Categoria editavel" className="rounded-2xl border border-white/10 bg-biolab-black/60 px-4 py-4 text-white outline-none focus:border-biolab-red" />
        <input defaultValue={brand.instagram} className="rounded-2xl border border-white/10 bg-biolab-black/60 px-4 py-4 text-white outline-none focus:border-biolab-red md:col-span-2" />
        <textarea defaultValue="Descricao editavel para aparecer imediatamente no site publico." className="h-40 rounded-2xl border border-white/10 bg-biolab-black/60 px-4 py-4 text-white outline-none focus:border-biolab-red md:col-span-2" />
      </div>
    </div>
  );
}
