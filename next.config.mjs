/** Static export: GitHub Pages serves it under /AffinityCore, production at the root. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: false, // scroll animations attach to the DOM once per page load
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
