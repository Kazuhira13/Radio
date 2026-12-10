// Lista de radios escrita a mano (luego vendrá de Supabase).
// Las dos radios de prueba son emisoras públicas de internet.
// Cuando tengas las URLs de las radios de Jalapa, cámbialas aquí.

export type Radio = {
  slug: string;       // identificador para la URL: /radio/prueba-uno
  nombre: string;
  frecuencia: string;
  stream: string;     // URL del audio en vivo (debe ser https)
};

export const radios: Radio[] = [
  {
    slug: "prueba-uno",
    nombre: "Radio de prueba 1",
    frecuencia: "Solo para pruebas",
    stream: "https://stream-02.surfernetwork.com/tq11k8tndseuv?zt=eyJhbGciOiJIUzI1NiJ9.eyJzdHJlYW0iOiJ0cTExazh0bmRzZXV2IiwiaG9zdCI6InN0cmVhbS0wMi5zdXJmZXJuZXR3b3JrLmNvbSIsInJ0dGwiOjUsImp0aSI6IklMWkc4V21KUWxxMnJsYmN5YlZLZHciLCJpYXQiOjE3OTY5MzYzNDAsImV4cCI6MTc5NjkzNjQwMH0.xREcac-mbu_nkNS-MXrImjrbNEYf-a7ZhBUGumHGhgo",
  },
  {
    slug: "prueba-dos",
    nombre: "Radio de prueba 2",
    frecuencia: "Solo para pruebas",
    stream: "https://stream.zeno.fm/sfqwqh7vd6quv",
  },
];

export function buscarRadio(slug: string) {
  return radios.find((r) => r.slug === slug);
}
