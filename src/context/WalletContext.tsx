import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useToast } from "@/hooks/use-toast";

interface WalletContextType {
  wallet: string | null;
  balance: number;
  isConnecting: boolean;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider = ({ children }: { children: ReactNode }) => {
  const [wallet, setWallet] = useState<string | null>(null);
  const [balance, setBalance] = useState(0);
  const [isConnecting, setIsConnecting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Check if wallet was previously connected
    const savedWallet = localStorage.getItem("connectedWallet");
    if (savedWallet) {
      setWallet(savedWallet);
      // Simulate fetching balance
      setBalance(parseFloat(localStorage.getItem("walletBalance") || "1.234"));
    }
  }, []);

  const connectWallet = async () => {
    setIsConnecting(true);
    
    try {
      // Simulate wallet connection delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Generate a mock wallet address
      const mockAddress = `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 6)}`;
      const mockBalance = parseFloat((Math.random() * 5).toFixed(4));
      
      setWallet(mockAddress);
      setBalance(mockBalance);
      
      // Save to localStorage
      localStorage.setItem("connectedWallet", mockAddress);
      localStorage.setItem("walletBalance", mockBalance.toString());
      
      toast({
        title: "Wallet Connected",
        description: `Successfully connected to ${mockAddress}`,
      });
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: "Failed to connect wallet. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setWallet(null);
    setBalance(0);
    localStorage.removeItem("connectedWallet");
    localStorage.removeItem("walletBalance");
    
    toast({
      title: "Wallet Disconnected",
      description: "Your wallet has been disconnected successfully.",
    });
  };

  return (
    <WalletContext.Provider value={{ wallet, balance, isConnecting, connectWallet, disconnectWallet }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
};
