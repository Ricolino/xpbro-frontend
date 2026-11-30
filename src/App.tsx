import { Suspense } from "react";
import { RouterProvider } from "react-router-dom";

import { router } from "@/app/router";

function App() {
  return (
    <Suspense
      fallback={
        <div
          className="flex min-h-screen items-center justify-center bg-[#0a0c10] text-sm text-slate-400"
          role="status"
        >
          Loading page...
        </div>
      }
    >
      <RouterProvider router={router} />
    </Suspense>
  );
}

export default App;
