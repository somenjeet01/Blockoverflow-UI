import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Wallet, ArrowUpRight, Clock, Coins, Settings, Plus, HelpCircle, Send, BarChart3, History } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useWallet } from "../context/WalletContext";
import { useToast } from "@/hooks/use-toast";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";

// Mock transaction data
const MOCK_TRANSACTIONS = [
  {
    id: 1,
    type: "send",
    amount: "0.125 ETH",
    to: "0x7bc1...9e3f",
    date: "Today, 10:24 AM",
    status: "completed"
  },
  {
    id: 2,
    type: "receive",
    amount: "0.5 ETH",
    from: "0x3fa5...7bc2",
    date: "Yesterday, 2:45 PM",
    status: "completed"
  },
  {
    id: 3,
    type: "swap",
    fromAmount: "0.2 ETH",
    toAmount: "400 USDC",
    date: "Yesterday, 11:30 AM",
    status: "completed"
  },
  {
    id: 4,
    type: "send",
    amount: "100 USDC",
    to: "0x9d2c...1a7b",
    date: "Jul 15, 2023",
    status: "completed"
  },
  {
    id: 5,
    type: "receive",
    amount: "0.08 ETH",
    from: "0xf21a...8c7d",
    date: "Jul 14, 2023",
    status: "completed"
  }
];

// Mock assets data
const MOCK_ASSETS = [
  {
    id: 1,
    name: "Ethereum",
    symbol: "ETH",
    balance: 1.234,
    value: 3456.78,
    change: 2.5
  },
  {
    id: 2,
    name: "USD Coin",
    symbol: "USDC",
    balance: 750.25,
    value: 750.25,
    change: 0.0
  },
  {
    id: 3,
    name: "Chainlink",
    symbol: "LINK",
    balance: 45.123,
    value: 586.60,
    change: -1.2
  },
  {
    id: 4,
    name: "Wrapped Bitcoin",
    symbol: "WBTC",
    balance: 0.025,
    value: 1250.75,
    change: 1.8
  }
];

const WalletPage = () => {
  const [transactions] = useState(MOCK_TRANSACTIONS);
  const [assets] = useState(MOCK_ASSETS);
  const [sendAmount, setSendAmount] = useState("");
  const [sendAddress, setSendAddress] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const { wallet, balance, connectWallet, isConnecting } = useWallet();
  const { toast } = useToast();
  const [totalValue, setTotalValue] = useState(0);

  useEffect(() => {
    const total = assets.reduce((sum, asset) => sum + asset.value, 0);
    setTotalValue(total);
  }, [assets]);

  const handleSendTransaction = () => {
    if (!sendAmount || !sendAddress) {
      toast({
        title: "Missing information",
        description: "Please enter both amount and recipient address",
        variant: "destructive",
      });
      return;
    }

    const amount = parseFloat(sendAmount);
    if (isNaN(amount) || amount <= 0) {
      toast({
        title: "Invalid amount",
        description: "Please enter a valid positive amount",
        variant: "destructive",
      });
      return;
    }

    if (amount > balance) {
      toast({
        title: "Insufficient balance",
        description: "You don't have enough ETH for this transaction",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setSendAmount("");
      setSendAddress("");
      
      toast({
        title: "Transaction sent",
        description: `Successfully sent ${amount} ETH to ${sendAddress.slice(0, 6)}...${sendAddress.slice(-4)}`,
      });
    }, 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  if (!wallet) {
    return (
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4">
        <motion.div 
          className="text-center max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Wallet className="w-10 h-10 text-primary" />
          </div>
          <h1 className="heading-2 mb-4">Connect Your Wallet</h1>
          <p className="subtitle mb-8">
            Connect your wallet to manage your crypto assets, view transactions, and more.
          </p>
          <Button 
            size="lg"
            onClick={connectWallet}
            disabled={isConnecting}
            className="gap-2"
          >
            {isConnecting ? "Connecting..." : "Connect Wallet"}
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 px-4 md:px-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <motion.h1 
          className="heading-lg mb-2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Wallet Dashboard
        </motion.h1>
        <motion.p 
          className="text-lg text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Manage your assets and transactions
        </motion.p>
      </div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="col-span-1">
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-medium">Wallet Balance</CardTitle>
              <CardDescription>Your current wallet balance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline">
                <span className="text-3xl font-bold">{balance.toFixed(4)}</span>
                <span className="ml-1 text-lg text-muted-foreground">ETH</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                ${(balance * 2800).toFixed(2)} USD
              </p>
            </CardContent>
            <CardFooter className="pt-0">
              <p className="text-xs text-muted-foreground">
                <Wallet className="inline w-3 h-3 mr-1" />
                {wallet}
              </p>
            </CardFooter>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="col-span-1">
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-medium">Portfolio Value</CardTitle>
              <CardDescription>Total value of all assets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline">
                <span className="text-3xl font-bold">${totalValue.toFixed(2)}</span>
                <span className="ml-1 text-lg text-muted-foreground">USD</span>
              </div>
              <div className="text-sm text-green-600 mt-1">
                +1.2% <span className="text-muted-foreground">past 24h</span>
              </div>
            </CardContent>
            <CardFooter className="pt-0">
              <p className="text-xs text-muted-foreground">
                <BarChart3 className="inline w-3 h-3 mr-1" />
                {assets.length} assets tracked
              </p>
            </CardFooter>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="col-span-1">
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-medium">Quick Actions</CardTitle>
              <CardDescription>Manage your wallet</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="flex flex-col items-center justify-center h-20 w-full">
                      <Send className="h-5 w-5 mb-1" />
                      <span className="text-xs">Send</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Send ETH</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Amount (ETH)</label>
                        <Input
                          type="number"
                          placeholder="0.0"
                          value={sendAmount}
                          onChange={(e) => setSendAmount(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Recipient Address</label>
                        <Input
                          placeholder="0x..."
                          value={sendAddress}
                          onChange={(e) => setSendAddress(e.target.value)}
                        />
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Available: {balance.toFixed(4)} ETH
                      </div>
                    </div>
                    <DialogFooter>
                      <Button 
                        onClick={handleSendTransaction}
                        disabled={isProcessing}
                      >
                        {isProcessing ? "Processing..." : "Send ETH"}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
                
                <Button variant="outline" className="flex flex-col items-center justify-center h-20 w-full">
                  <Plus className="h-5 w-5 mb-1" />
                  <span className="text-xs">Deposit</span>
                </Button>
                
                <Button variant="outline" className="flex flex-col items-center justify-center h-20 w-full">
                  <HelpCircle className="h-5 w-5 mb-1" />
                  <span className="text-xs">Help</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      <Tabs defaultValue="assets" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="assets" className="flex items-center">
            <Coins className="mr-2 h-4 w-4" />
            Assets
          </TabsTrigger>
          <TabsTrigger value="activity" className="flex items-center">
            <History className="mr-2 h-4 w-4" />
            Activity
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="assets" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Your Assets</CardTitle>
              <CardDescription>
                View and manage your cryptocurrency holdings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assets.map((asset) => (
                  <div key={asset.id} className="flex items-center justify-between py-3 border-b last:border-b-0">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mr-4">
                        <span className="font-semibold text-sm">{asset.symbol.charAt(0)}</span>
                      </div>
                      <div>
                        <h4 className="font-medium">{asset.name}</h4>
                        <p className="text-sm text-muted-foreground">{asset.balance.toFixed(4)} {asset.symbol}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${asset.value.toFixed(2)}</p>
                      <p className={`text-sm ${asset.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {asset.change >= 0 ? '+' : ''}{asset.change}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Your recent transactions and wallet activity
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.map((tx) => (
                  <div key={tx.id} className="flex items-start justify-between py-3 border-b last:border-b-0">
                    <div className="flex items-start">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
                        tx.type === 'receive' 
                          ? 'bg-green-100 text-green-600' 
                          : tx.type === 'send' 
                            ? 'bg-blue-100 text-blue-600'
                            : 'bg-purple-100 text-purple-600'
                      }`}>
                        {tx.type === 'receive' ? (
                          <ArrowUpRight className="h-5 w-5 rotate-180" />
                        ) : tx.type === 'send' ? (
                          <ArrowUpRight className="h-5 w-5" />
                        ) : (
                          <ArrowUpRight className="h-5 w-5 rotate-90" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-medium capitalize">{tx.type === 'swap' ? 'Swap' : tx.type === 'send' ? 'Sent' : 'Received'}</h4>
                        {tx.type === 'swap' ? (
                          <p className="text-sm text-muted-foreground">
                            {tx.fromAmount} → {tx.toAmount}
                          </p>
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            {tx.type === 'send' ? `To: ${tx.to}` : `From: ${tx.from}`}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-medium ${
                        tx.type === 'receive' ? 'text-green-600' : ''
                      }`}>
                        {tx.type === 'receive' ? '+' : ''}{tx.amount}
                      </p>
                      <p className="text-xs text-muted-foreground flex items-center justify-end">
                        <Clock className="h-3 w-3 mr-1" />
                        {tx.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Wallet Settings</CardTitle>
              <CardDescription>
                Manage your wallet preferences and security settings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-2">Account Details</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-muted-foreground">Wallet Address</span>
                      <span className="font-mono text-sm">{wallet}</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-muted-foreground">Network</span>
                      <span className="text-sm">Ethereum Mainnet</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default WalletPage;
