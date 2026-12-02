// Extiende app.json. En GitHub Pages el sitio vive en /<nombre-del-repo>,
// así que el workflow de deploy define EXPO_BASE_URL con ese valor.
module.exports = ({ config }) => ({
  ...config,
  experiments: {
    ...(config.experiments ?? {}),
    baseUrl: process.env.EXPO_BASE_URL ?? '',
  },
});
