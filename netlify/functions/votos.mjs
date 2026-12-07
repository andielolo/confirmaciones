// Función de Netlify: guarda y lee los votos en Netlify Blobs.
// Se publica sola en /api/votos al subir el proyecto.
//
// Lógica: un "blob" por persona (la llave es su nombre normalizado).
// Así, si dos personas votan al mismo tiempo, no se pisan entre sí,
// y si alguien vuelve a votar con su nombre, se reemplaza su respuesta.
import { getStore } from "@netlify/blobs";

const clave = (n) =>
  n.normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toLowerCase().replace(/\s+/g, " ");

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export default async (req) => {
  const store = getStore({ name: "votos", consistency: "strong" });

  if (req.method === "GET") {
    const { blobs } = await store.list();
    const respuestas = (
      await Promise.all(blobs.map((b) => store.get(b.key, { type: "json" })))
    ).filter(Boolean);
    return json({ respuestas });
  }

  if (req.method === "POST") {
    let data;
    try { data = await req.json(); } catch { return json({ ok: false, error: "JSON inválido" }, 400); }

    const nombre = String(data.nombre || "").trim().replace(/\s+/g, " ").slice(0, 60);
    if (!nombre) return json({ ok: false, error: "Falta el nombre" }, 400);

    const dias = (Array.isArray(data.dias) ? data.dias : [])
      .map(String)
      .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))
      .slice(0, 200);

    await store.setJSON(clave(nombre), { nombre, dias });
    return json({ ok: true });
  }

  return json({ ok: false, error: "Método no permitido" }, 405);
};

export const config = { path: "/api/votos" };
