import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Navigation from "./components/Navigation";
// import Header from "./components/Header";
import ArchitectureDiagram from "./components/ArchitectureDiagram";
import ProgressTimeline from "./components/ProgressTimeline";
import Objectives from "./components/Objectives";
import SQLOptimizer from "./components/SQLOptimizer";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/architecture" element={<ArchitectureDiagram />} />
          <Route path="/progress" element={<ProgressTimeline />} />
          <Route path="/objectives" element={<Objectives />} />
          <Route path="/optimizer" element={<SQLOptimizer />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
