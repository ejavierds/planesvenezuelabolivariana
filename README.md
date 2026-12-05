# Venezuela Planificada en Revolución

**Atlas Estratégico Dual:** *Ley Orgánica del Plan de la Patria de las 7 Grandes Transformaciones (2025–2031)* & *Plan Venezuela Renace: Programa Nacional para la Recuperación y la Prosperidad (2026–2036)*.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fejavierds%2Fplanesvenezuelabolivariana&project-name=planesvenezuelabolivariana&repository-name=planesvenezuelabolivariana)

---

## Arquitectura Técnica

- **Framework:** Next.js 15 (App Router, SSG) + React 19 + TypeScript (`strict: true`).
- **Estilos y Accesibilidad:** Tailwind CSS (`darkMode: 'class'`), escala tipográfica `A- / A / A+`, modo alto contraste, navegación por teclado (`Ctrl+K`, `Esc`) y soporte bilingüe **ES / EN**.
- **Visualización Ultra-Liviana:** Gráficos nativos en **SVG + React** (cero librerías pesadas externas).
- **SEO & Edge:** Fuentes `next/font/google` (`Plus Jakarta Sans` e `Inter`), Open Graph en Vercel Edge (`app/opengraph-image.tsx`), JSON-LD, `sitemap.xml` y `robots.txt` con detección automática de dominio de **Vercel** (`VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`).
- **Seguridad:** Cabeceras HTTP reforzadas y CSP en `next.config.ts` con `frame-src https://drive.google.com https://docs.google.com` para el visor PDF integrado.

---

## Fuentes Documentales Oficiales

1. **Ley Orgánica del Plan de la Patria de las 7 Grandes Transformaciones 2025–2031**  
   Gaceta Oficial N.° 6.907 Extraordinario · 24 de mayo de 2025 · 280 págs. · [Ver en Google Drive](https://drive.google.com/file/d/1VYBR5Xqf0Di-dPzZVyByxTPn79PX5l4z/view?usp=drive_link)
2. **Plan Venezuela Renace: Programa Nacional para la Recuperación y la Prosperidad (2026–2036)**  
   República Bolivariana de Venezuela · Noviembre de 2026 · 97 págs. · [Ver en Google Drive](https://drive.google.com/file/d/1U9CRRDY5ehZt6GhMIs3u-ShajhD3faj9/view?usp=drive_link)

---

## Desarrollo y Verificación Local

```bash
npm install
npm run typecheck
npm run build
npm run start
```

## Despliegue desde GitHub en Vercel

1. Sube la rama `main` a [`ejavierds/planesvenezuelabolivariana`](https://github.com/ejavierds/planesvenezuelabolivariana):
   ```bash
   git push -u origin main
   ```
2. En **Vercel → Add New… → Project**, importa el repositorio `ejavierds/planesvenezuelabolivariana` (Vercel detectará automáticamente **Next.js** sin configuración extra).
3. Haz clic en **Deploy**. Cada `git push` posterior a `main` generará un despliegue automático en producción y cada *Pull Request* generará una URL de vista previa.

---

**Licencia de contenido e interfaz:** CC BY-NC-SA 4.0 (2026) · **Diseñado por [@ejavierds](https://github.com/ejavierds) y potenciado con IA**.
