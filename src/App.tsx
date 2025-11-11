import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PageTransition } from "./components/page-transition";
import { WalletProvider } from "./context/WalletContext";
import Header from "./components/header";
import Footer from "./components/footer";
import QuestionsPage from "./pages/questions-page";
import AnswersPage from "./pages/answers-page";
import ManagePage from "./pages/manage-page";
import WalletPage from "./pages/wallet-page";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <WalletProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-background">
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route
                  path="/"
                  element={
                    <PageTransition>
                      <QuestionsPage />
                    </PageTransition>
                  }
                />
                <Route
                  path="/answer/:id"
                  element={
                    <PageTransition>
                      <AnswersPage />
                    </PageTransition>
                  }
                />
                <Route
                  path="/answer"
                  element={
                    <PageTransition>
                      <AnswersPage />
                    </PageTransition>
                  }
                />
                <Route
                  path="/manage"
                  element={
                    <PageTransition>
                      <ManagePage />
                    </PageTransition>
                  }
                />
                <Route
                  path="/wallet"
                  element={
                    <PageTransition>
                      <WalletPage />
                    </PageTransition>
                  }
                />
                <Route
                  path="*"
                  element={
                    <PageTransition>
                      <NotFound />
                    </PageTransition>
                  }
                />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </WalletProvider>
  </QueryClientProvider>
);

export default App;
