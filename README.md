# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Cómo poner el sitio en producción (deploy manual)

Para **ver el sitio en producción** por tu cuenta (Vercel, Netlify, GitHub Pages, etc.):

### 1. Instalar dependencias

En la raíz del proyecto:

```bash
npm install
# o, si usas Bun:
bun install
```

### 2. Probar en local

```bash
npm run dev
# o: bun run dev
```

Abre **http://localhost:8080**. Comprueba que la navbar, el hero con el diente 3D, servicios, about, formulario de citas y footer se vean bien.

### 3. Generar build de producción

```bash
npm run build
# o: bun run build
```

Se crea la carpeta **`dist`** con los archivos estáticos listos para subir a un hosting.

### 4. Probar el build en local (opcional)

```bash
npm run preview
# o: bun run preview
```

Sirve la carpeta `dist` en local para comprobar que todo funciona igual que en producción.

### 5. Desplegar

- **Vercel / Netlify**: Conecta el repo y usa **Build command**: `npm run build`, **Publish directory**: `dist`. No hace falta configurar base path si el sitio está en la raíz del dominio.
- **GitHub Pages** (si la app está en `https://usuario.github.io/repo/`): En `vite.config.ts` añade `base: '/nombre-del-repo/'` dentro del objeto que devuelve la config (junto a `server`, `plugins`, `resolve`). Luego en el router, si usas `BrowserRouter`, configúralo con `basename="/nombre-del-repo"` en `App.tsx`.

### Requisitos

- **Node.js** 18+ (o Bun).
- Navegadores con soporte **WebGL** (para el diente 3D con React Three Fiber). En móviles puede haber avisos de rendimiento; es normal.

### Notas

- El formulario de citas solo muestra un mensaje de éxito en el cliente; no envía datos a un backend. Para guardar citas necesitarías conectar un backend o un servicio (email, formulario externo, etc.).
- Las fuentes (DM Sans, Playfair Display) se cargan desde Google Fonts; en producción funcionan igual.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
