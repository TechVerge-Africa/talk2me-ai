import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'LUUM — Intelligent Communication Infrastructure',
    short_name: 'LUUM',
    description:
      'Intelligent communication infrastructure that adapts to networks, understands people and remembers what matters.',
    start_url: '/',
    display: 'standalone',
    background_color: '#05080F',
    theme_color: '#2563EB',
    orientation: 'portrait-primary',
    scope: '/',
    icons: [
      {
        src: '/assets/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/assets/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/assets/icon-maskable-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/assets/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
