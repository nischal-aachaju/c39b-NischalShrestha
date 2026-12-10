import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import HowItWorks from "./pages/HowItWorks";
import Layout from "./components/layout/Layout";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
// import Button from "./components/ui/Button";
export default function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgotpassword" element={<ForgotPassword/>}/>
          <Route path="/how" element={<HowItWorks />} />
        </Route>
        {/* <Route path="/" element={<Home />} /> */}

      </Routes>

    </>
  );
}