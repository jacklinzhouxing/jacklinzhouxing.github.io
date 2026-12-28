import { BrowserRouter, Route, Routes } from "react-router-dom";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import ScrollManager from "@/components/ScrollManager";
import ResearchAutomation from "./pages/ResearchAutomation.tsx";
import ResearchInfrastructure from "./pages/ResearchInfrastructure.tsx";
import ResearchGovernance from "./pages/ResearchGovernance.tsx";
import ResearchInnovation from "./pages/ResearchInnovation.tsx";

const App = () => (
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <ScrollManager />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/research/automation" element={<ResearchAutomation />} />
      <Route path="/research/infrastructure" element={<ResearchInfrastructure />} />
      <Route path="/research/governance" element={<ResearchGovernance />} />
      <Route path="/research/innovation" element={<ResearchInnovation />} />
      {/* When adding a route, also add it to scripts/prerender-routes.mjs and public/sitemap.xml. */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
