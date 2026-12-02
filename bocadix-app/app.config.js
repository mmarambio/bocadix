// En GitHub Pages el sitio vive en /bocadix, definido por el workflow de deploy.
module.exports = ({ config }) => ({
  ...config,
  experiments: {
    ...(config.experiments ?? {}),
    baseUrl: process.env.EXPO_BASE_URL ?? '',
  },
});
