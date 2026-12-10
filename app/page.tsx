import { radios } from "@/data/radios";
import RadioCard from "@/components/RadioCard";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-3xl font-bold">Radios de Jalapa</h1>
      <p className="mt-1 text-gray-600">Elige una emisora y escúchala en vivo.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {radios.map((r) => (
          <RadioCard key={r.slug} radio={r} />
        ))}
      </div>
    </main>
  );
}