// Los textos legales viven solo en la tienda (photopoema.com). La landing manda ahí con 308 y conserva los parámetros.
// "missing" evita un ciclo si este proyecto llega a responder en el dominio de la tienda.
const TIENDA = "https://photopoema.com";
const RUTAS = ["/terminos", "/privacidad", "/garantia", "/envios"];

/** @type {import('next').NextConfig} */
module.exports = {
  async redirects() {
    return RUTAS.map((ruta) => ({
      source: ruta,
      destination: `${TIENDA}${ruta}`,
      permanent: true,
      missing: [
        { type: "host", value: "photopoema.com" },
        { type: "host", value: "www.photopoema.com" },
      ],
    }));
  },
};
