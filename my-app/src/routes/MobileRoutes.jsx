import { Routes, Route } from "react-router-dom";
import LandingMobile from "../mobile/LandingMobile";
import LoginMobile from "../mobile/LoginMobile";
import RegisterMobile from "../mobile/RegisterMobile";

export default function MobileRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingMobile />} />
      <Route path="/login" element={<LoginMobile />} />
      <Route path="/register" element={<RegisterMobile />} />
    </Routes>
  );
}
