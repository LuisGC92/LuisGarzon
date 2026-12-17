// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';

// Si conectas un dominio propio, cambia `site` por tu dominio y `base` por '/'.
const site = 'https://luisgc92.github.io';
const base = '/LuisGarzon';

/** Antepone `base` a las rutas absolutas de imágenes y enlaces escritos en Markdown. */
function rehypeBase() {
  const prefix = base.replace(/\/$/, '');
  /** @param {unknown} v */
  const fix = (v) => (typeof v === 'string' && v.startsWith('/') && !v.startsWith('//') && !v.startsWith(prefix + '/') ? prefix + v : v);
  /** @param {any} node Nodo del árbol HTML (hast). */
  const walk = (node) => {
    if (node.type === 'element' && node.properties) {
      if ('src' in node.properties) node.properties.src = fix(node.properties.src);
      if ('href' in node.properties) node.properties.href = fix(node.properties.href);
    }
    // El HTML escrito dentro del Markdown llega como texto sin procesar.
    if (node.type === 'raw' && typeof node.value === 'string') {
      node.value = node.value.replace(/\b(src|href)="(\/[^"]*)"/g, (/** @type {string} */ _, /** @type {string} */ attr, /** @type {string} */ v) => `${attr}="${fix(v)}"`);
    }
    (node.children || []).forEach(walk);
  };
  return (/** @type {any} */ tree) => walk(tree);
}

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  markdown: { processor: unified({ rehypePlugins: [rehypeBase] }), syntaxHighlight: false },
  // Política de seguridad de contenido: solo se ejecuta el código propio del sitio
  // (Astro firma cada script y estilo con un hash) y solo se envían datos a Web3Forms
  // (formulario) y a Cloudflare Web Analytics (conteo de visitas, sin cookies).
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self' https://api.web3forms.com https://cloudflareinsights.com",
        "form-action 'self' https://api.web3forms.com",
        "base-uri 'self'",
        "object-src 'none'",
        "frame-src 'none'",
        "worker-src 'none'",
        "manifest-src 'self'",
      ],
    },
  },
});
