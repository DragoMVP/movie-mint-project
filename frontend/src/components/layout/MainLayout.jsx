import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Toast from "../common/Toast";

const MainLayout = () => (
  <div className="min-h-screen bg-slate-950 text-slate-100">
    <Navbar />
    <main className="pb-16">
      <Outlet />
    </main>
    <Footer />
    <Toast />
  </div>
);

export default MainLayout;
