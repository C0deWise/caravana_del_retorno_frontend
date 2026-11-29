import type { NextConfig } from "next";
import { getLocalDevOrigins } from "./config/dev-network";

const nextConfig: NextConfig = {
  // Permite abrir el servidor de desarrollo desde otras IP de la red local.
  allowedDevOrigins: getLocalDevOrigins(),
  // Genera un servidor Node autocontenido en .next/standalone (lo usa el Dockerfile).
  output: "standalone",
};

export default nextConfig;
