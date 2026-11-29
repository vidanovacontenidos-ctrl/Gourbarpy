/** @type {import('next').NextConfig} */
const nextConfig = {
  // Exportación estática: genera la carpeta /out lista para cualquier hosting
  // (Vercel, Netlify, GitHub Pages, cPanel, S3...).
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    // Requerido para exportación estática. Las imágenes ya están optimizadas en WebP.
    unoptimized: true,
  },
};

export default nextConfig;
