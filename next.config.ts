import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Rewrites per mantenere /codex sul server Aruba
  async rewrites() {
    return [
      {
        source: '/codex',
        destination: 'https://angeloiandolo.it/codex/',
      },
      {
        source: '/codex/:path*',
        destination: 'https://angeloiandolo.it/codex/:path*',
      },
    ]
  },
  
  // Configurazione immagini per permettere domini esterni
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'angeloiandolo.it',
      },
    ],
  },
}

export default nextConfig
