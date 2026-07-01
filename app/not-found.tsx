import Link from "next/link";

export default function NotFound() {
  return (
    <main className="brand-shell grid min-h-screen place-items-center px-4 text-center text-white">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.3em] text-biolab-red">404</p>
        <h1 className="mt-4 text-5xl font-black">Pagina nao encontrada</h1>
        <p className="mt-4 text-white/68">O conteudo solicitado nao esta disponivel.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-biolab-red px-7 py-4 font-black text-white">
          Voltar para inicio
        </Link>
      </div>
    </main>
  );
}
