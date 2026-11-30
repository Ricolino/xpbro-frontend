import { Outlet } from "react-router-dom";

import { Footer } from "@/components/layouts/Footer";
import { Header } from "@/components/layouts/Header";

export const PublicLayout = () => {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#0a0c10] text-slate-100">
      <div className="pointer-events-none fixed left-1/2 top-0 h-[400px] w-[1000px] -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[140px]" />
      <div className="pointer-events-none fixed left-[-10%] top-[40%] h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[160px]" />
      <div className="pointer-events-none fixed right-[-10%] top-[60%] h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[160px]" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />

        <main className="mx-auto flex w-full max-w-7xl flex-1 px-4 py-6 pb-24 sm:px-6">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
};
