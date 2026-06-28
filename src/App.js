import { BrowserRouter ,Routes, Route } from "react-router-dom";
import Landingpage from "./pages/LandingPage"; 
import OnboardingPage from "./pages/OnboardingPage";
import Dashboard from "./pages/Dashboard";
import"./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landingpage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
 <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}


export default App;