import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import Dashboard from "@/pages/Dashboard";
import MateriasPage from "@/pages/MateriasPage";
import ConteudosPage from "@/pages/ConteudosPage";
import ModulosPage from "@/pages/ModulosPage";
import MateriaisPage from "@/pages/MateriaisPage";
import AlunosPage from "@/pages/AlunosPage";
import ProfessoresPage from "@/pages/ProfessoresPage";
import TurmasPage from "@/pages/TurmasPage";
import PresencaPage from "@/pages/PresencaPage";
import NotasPage from "@/pages/NotasPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/materias" element={<MateriasPage />} />
            <Route path="/conteudos" element={<ConteudosPage />} />
            <Route path="/modulos" element={<ModulosPage />} />
            <Route path="/materiais" element={<MateriaisPage />} />
            <Route path="/alunos" element={<AlunosPage />} />
            <Route path="/professores" element={<ProfessoresPage />} />
            <Route path="/turmas" element={<TurmasPage />} />
            <Route path="/presenca" element={<PresencaPage />} />
            <Route path="/notas" element={<NotasPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
