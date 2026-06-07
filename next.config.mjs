/** @type {import('next').NextConfig} */

// En GitHub Pages el sitio se sirve en /<repo>/. El workflow define
// NEXT_PUBLIC_BASE_PATH; en local queda vacío para servir en la raíz.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: {
    // Sirve los PNG/SVG locales sin el optimizador (requerido para export estático).
    unoptimized: true,
  },
};

export default nextConfig;
