import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Router as WouterRouter, Switch } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import CompetenciasPage from "./pages/CompetenciasPage";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import ModuloPage from "./pages/ModuloPage";
import TrilhaPage from "./pages/TrilhaPage";

function Router() {
  const rotas = (
    <Switch>
      <Route path={"/"} component={Dashboard} />
      <Route path={"/trilha/:trilhaId"} component={TrilhaPage} />
      <Route path={"/trilha/:trilhaId/modulo/:moduloId"} component={ModuloPage} />
      <Route path={"/competencias"} component={CompetenciasPage} />
      {/* Gerador de anamnese original, preservado */}
      <Route path={"/anamnese"} component={Home} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );

  // Builds estáticos (previews/artifacts) usam roteamento por hash,
  // que funciona em qualquer host sem configuração de servidor.
  if (import.meta.env.VITE_HASH_ROUTING) {
    return <WouterRouter hook={useHashLocation}>{rotas}</WouterRouter>;
  }
  return rotas;
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
