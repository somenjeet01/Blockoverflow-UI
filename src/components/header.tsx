
import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Wallet } from "lucide-react";
import { useWallet } from "@/context/WalletContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const { wallet, balance, connectWallet, disconnectWallet, isConnecting } = useWallet();
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled ? "glass py-3" : "bg-transparent py-5"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container-custom flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="relative size-10 rounded-lg flex items-center justify-center">
           <img src="/vite.svg" alt="Logo" className="w-6 h-6" />
          </div>
          <Link to="/" className="text-xl font-display text-blue-900">
            Blockoverflow
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center space-x-1">
          {[
            { path: "/", label: "Questions" },
            { path: "/answer", label: "Answer" },
            { path: "/manage", label: "Manage" },
            { path: "/wallet", label: "Wallet" },
          ].map((item) => (
            <Link key={item.path} to={item.path}>
              <Button
                variant={isActive(item.path) ? "default" : "ghost"}
                className="relative group"
                size="sm"
              >
                {item.label}
                {isActive(item.path) && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-primary"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  ></motion.span>
                )}
              </Button>
            </Link>
          ))}
        </nav>
        
        <div className="hidden md:block pl-6 border-l border-border/50">
          {wallet ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center space-x-2">
                  <Wallet className="w-4 h-4" />
                  <span className="font-medium text-sm">
                    {wallet.slice(0, 6)}...{wallet.slice(-4)}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="p-2 border-b">
                  <p className="text-xs text-muted-foreground">Balance</p>
                  <p className="font-medium">{balance.toFixed(4)} ETH</p>
                </div>
                <DropdownMenuItem onClick={disconnectWallet} className="text-destructive focus:text-destructive">
                  Disconnect Wallet
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button 
              onClick={connectWallet} 
              disabled={isConnecting}
              className="btn-primary"
            >
              {isConnecting ? "Connecting..." : "Connect Wallet"}
            </Button>
          )}
        </div>
        
        <Button variant="outline" size="icon" className="md:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </Button>
      </div>
    </motion.header>
  );
};

export default Header;
