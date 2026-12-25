# Jordan Valencia · Portafolio

Portafolio personal en Next.js 15 (App Router), compilado y servido en **Cloudflare Workers** mediante `vinext`.

## Desarrollo local

```bash
npm install
npm run dev:vinext     # http://localhost:3001
npm run build:vinext
npm run start:vinext
```

## Despliegue

El workers incluye los custom domains `jordan-valencia.com` y `www.jordan-valencia.com` en `cloudflare.config.ts`.

```bash
npm run deploy:vinext
```

También está configurado `.github/workflows/deploy.yml` para desplegar automáticamente al hacer push a `main`. Para habilitarlo, añade estos secrets en GitHub (`Settings > Secrets and variables > Actions`):

- `CLOUDFLARE_ACCOUNT_ID`: ID de la cuenta de Cloudflare.
- `CLOUDFLARE_API_TOKEN`: token con permisos **Account > Workers Scripts: Edit** y **Account > Workers Tail / D1** según corresponda (no usar el token global de la cuenta).

## Formulario de contacto

El formulario usa EmailJS desde el navegador. Los identificadores se pueden sobreescribir con variables de entorno públicas (ver `.env.example`), con valores de respaldo en `src/components/Contact.tsx`.

**Importante:** en el panel de EmailJS (`Account > Security > Allowed origins / domains`) debe estar autorizado `https://jordan-valencia.com` (y `https://www.jordan-valencia.com`) para que el envío funcione tras la migración desde Vercel.

## Rutas

- `/`: portafolio principal.
- `/x`: página de prueba de diseño (`noindex`, excluida de `sitemap.xml` y `robots.txt`).
