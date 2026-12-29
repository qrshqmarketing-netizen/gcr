import { BUSINESS, META } from '@/data/site';

// /manifest.webmanifest: the site's name, colors and icon for browsers and phones.
export default function manifest() {
  return {
    name: BUSINESS.name, short_name: 'GCR', description: META.description, start_url: '/', display: 'browser', background_color: '#ffffff', theme_color: '#ffffff', lang: 'en-US',
    icons: [{ src: '/icon.png', sizes: '512x512', type: 'image/png' }, { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  };
}
