import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { radios, buscarRadio } from "@/data/radios";
import RadioCard from "@/components/RadioCard";

// Le dice a Next.js qué páginas de radio existen, para prepararlas de antemano
export function generateStaticParams() {
  return radios.map((r) => ({ slug: r.slug }));
}

// La página se muestra al instante; solo la parte de la radio espera a la URL
export default function RadioPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link href="/" className="text-blue-700 hover:underline">
        Volver a todas las radios
      </Link>
      <Suspense fallback={<p className="mt-4 text-gray-500">Cargando radio…</p>}>
        <DetalleRadio params={params} />
      </Suspense>
    </main>
  );
}

// Esta parte lee la URL para saber qué radio mostrar
async function DetalleRadio({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const radio = buscarRadio(slug);
  if (!radio) notFound();

  return (
    <>
      <h1 className="mt-4 text-3xl font-bold">{radio.nombre}</h1>
      <p className="text-gray-600">{radio.frecuencia}</p>
      <div className="mt-6">
        <RadioCard radio={radio} />
      </div>
    </>
  );
}