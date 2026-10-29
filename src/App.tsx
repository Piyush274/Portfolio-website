import React, { Suspense, lazy } from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster as HotToaster } from 'react-hot-toast';
import { CvModalProvider } from "./context/CvModalContext";
import Index from "./pages/Index";
import CvPage from "./pages/CvPage";
import NotFound from "./pages/NotFound";
import AnalyticsTracker from "./components/AnalyticsTracker";

const AdminPage = lazy(() => import("./pages/AdminPage"));

const queryClient = new QueryClient();

const AdminLoadingFallback = () => (
  <div className="min-h-screen bg-[#111111] flex items-center justify-center text-white">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      <span className="text-sm font-medium text-neutral-400">Loading Admin Dashboard...</span>
    </div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CvModalProvider>
        <Toaster />
        <Sonner />
        <HotToaster />
        <BrowserRouter>
          <AnalyticsTracker />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/cv" element={<CvPage />} />
            <Route path="/resume" element={<CvPage />} />
            <Route
              path="/admin"
              element={
                <Suspense fallback={<AdminLoadingFallback />}>
                  <AdminPage />
                </Suspense>
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </CvModalProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
