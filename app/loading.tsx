import Image from "next/image";

export default function Loading() {
  return (
    <main className="brand-shell grid min-h-screen place-items-center text-white">
      <div className="text-center">
        <Image src="/biolab-logo.png" alt="Biolab" width={320} height={140} className="mx-auto h-28 w-auto object-contain" priority />
        <div className="mx-auto mt-8 h-1.5 w-64 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-biolab-red" />
        </div>
      </div>
    </main>
  );
}
