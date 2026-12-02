// Prefijo de ruta del sitio web. Vacío = raíz del dominio (www.bocadix.com.ar).
// Para publicar bajo una subruta (ej. mmarambio.github.io/bocadix) definir EXPO_BASE_URL=/bocadix.
module.exports = ({ config }) => ({
  ...config,
  experiments: {
    ...(config.experiments ?? {}),
    baseUrl: process.env.EXPO_BASE_URL ?? '',
  },
});
