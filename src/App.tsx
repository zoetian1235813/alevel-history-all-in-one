/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import Paper1 from "./pages/Paper1";
import Paper2 from "./pages/Paper2";
import Paper3 from "./pages/Paper3";
import Paper4 from "./pages/Paper4";
import IGCSE from "./pages/IGCSE";
import Coursework from "./pages/Coursework";
import Resources from "./pages/Resources";
import Tools from "./pages/Tools";
import Journey from "./pages/Journey";
import Slides from "./pages/Slides";
import Vocabulary from "./pages/Vocabulary";
import TeacherDashboard from "./pages/TeacherDashboard";
import AgentStudio from "./pages/AgentStudio";
import PromoVideo from "./pages/PromoVideo";
import CIEHistory from "./pages/CIEHistory";
import { AuthProvider } from "./contexts/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/igcse" element={<IGCSE />} />
            <Route path="/paper1" element={<Paper1 />} />
            <Route path="/paper2" element={<Paper2 />} />
            <Route path="/paper3" element={<Paper3 />} />
            <Route path="/paper4" element={<Paper4 />} />
            <Route path="/coursework" element={<Coursework />} />
            <Route path="/vocab" element={<Vocabulary />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/journey" element={<Journey />} />
            <Route path="/slides" element={<Slides />} />
            <Route path="/promo" element={<PromoVideo />} />
            <Route path="/teacher" element={<TeacherDashboard />} />
            <Route path="/studio" element={<AgentStudio />} />
            <Route path="/cie" element={<CIEHistory />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
