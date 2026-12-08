import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async redirects() {
    // Experiencia queda oculta hasta tener contenido real.
    return [{ source: "/experience", destination: "/about", permanent: false }];
  },
};

export default nextConfig;
