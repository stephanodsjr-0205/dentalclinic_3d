import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { ErrorBoundary } from "./components/ErrorBoundary";
import "./index.css";

const RootFallback = () => (
  <div
    className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 bg-[hsl(210,60%,98%)] text-[hsl(215,45%,12%)]"
    style={{ fontFamily: "'DM Sans', sans-serif" }}
  >
    <h1 className="text-xl font-semibold">Algo salió mal</h1>
    <p className="text-sm text-center text-[hsl(215,20%,52%)] max-w-sm">
      La aplicación no pudo cargar correctamente. Prueba recargar la página.
    </p>
    <button
      type="button"
      onClick={() => window.location.reload()}
      className="px-6 py-3 rounded-full bg-[hsl(199,80%,42%)] text-white font-medium hover:opacity-90"
    >
      Recargar página
    </button>
  </div>
);

createRoot(document.getElementById("root")!).render(
  <ErrorBoundary fallback={<RootFallback />}>
    <App />
  </ErrorBoundary>
);
