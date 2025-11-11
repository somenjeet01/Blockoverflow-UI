
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { Bell, BookOpen, Bookmark, Edit, Eye, ListChecks, MessageCircle, MessageSquare, PenLine, Plus, ThumbsUp, Trash2 } from "lucide-react";

const ManagePage = () => {
  return (
    <div className="container-custom py-12">
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 transition-colors">Your Dashboard</Badge>
        <h1 className="heading-1 mb-4">Manage Your Content</h1>
        <p className="subtitle max-w-2xl mx-auto">
          Track your questions, answers, and saved content in one place. Manage your contributions and stay updated with the latest interactions.
        </p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 * index }}
          >
            <Card className="border-border/60">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">{stat.title}</p>
                    <p className="text-3xl font-bold font-display mt-1">{stat.value}</p>
                  </div>
                  <div className={`size-12 rounded-full flex items-center justify-center ${stat.iconBackground}`}>
                    <stat.icon className="size-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Tabs defaultValue="questions" className="mb-8">
          <TabsList className="grid grid-cols-4 max-w-md mx-auto mb-8">
            <TabsTrigger value="questions" className="flex items-center gap-2">
              <MessageSquare className="size-4" />
              <span className="hidden sm:inline">Questions</span>
            </TabsTrigger>
            <TabsTrigger value="answers" className="flex items-center gap-2">
              <MessageCircle className="size-4" />
              <span className="hidden sm:inline">Answers</span>
            </TabsTrigger>
            <TabsTrigger value="saved" className="flex items-center gap-2">
              <Bookmark className="size-4" />
              <span className="hidden sm:inline">Saved</span>
            </TabsTrigger>
            <TabsTrigger value="drafts" className="flex items-center gap-2">
              <PenLine className="size-4" />
              <span className="hidden sm:inline">Drafts</span>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="questions">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Your Questions</h2>
              <Button className="gap-2">
                <Plus className="size-4" />
                <span>New Question</span>
              </Button>
            </div>
            
            <div className="space-y-4">
              {userQuestions.map((question, index) => (
                <motion.div
                  key={question.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 * index }}
                >
                  <Card className="overflow-hidden card-hover border-border/60">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between">
                        <CardTitle className="text-lg font-medium">{question.title}</CardTitle>
                        <Badge variant={question.status === "Active" ? "default" : "secondary"}>
                          {question.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Posted on {question.date}</p>
                    </CardHeader>
                    
                    <CardContent className="pb-3">
                      <p className="text-sm line-clamp-2">{question.content}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {question.tags.map(tag => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    
                    <CardFooter className="border-t border-border/60 pt-3 pb-3 flex justify-between">
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <ThumbsUp className="size-3.5" /> {question.likes}
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="size-3.5" /> {question.answers}
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="size-3.5" /> {question.views}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Edit className="size-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive">
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="answers">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Your Answers</h2>
              <Button variant="outline" className="gap-2">
                <ListChecks className="size-4" />
                <span>Sort by Recent</span>
              </Button>
            </div>
            
            <div className="space-y-4">
              {userAnswers.map((answer, index) => (
                <motion.div
                  key={answer.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 * index }}
                >
                  <Card className="overflow-hidden card-hover border-border/60">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">You answered:</p>
                          <CardTitle className="text-lg font-medium">{answer.questionTitle}</CardTitle>
                        </div>
                        {answer.isBestAnswer && (
                          <Badge className="bg-amber-400/90 hover:bg-amber-400/90 text-amber-950">Best Answer</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">Answered on {answer.date}</p>
                    </CardHeader>
                    
                    <CardContent className="pb-3">
                      <p className="text-sm line-clamp-2">{answer.content}</p>
                    </CardContent>
                    
                    <CardFooter className="border-t border-border/60 pt-3 pb-3 flex justify-between">
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <ThumbsUp className="size-3.5" /> {answer.upvotes}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Edit className="size-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive">
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="saved">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Saved Content</h2>
            </div>
            
            <div className="space-y-4">
              {savedContent.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 * index }}
                >
                  <Card className="overflow-hidden card-hover border-border/60">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between">
                        <div>
                          <Badge variant="outline" className="mb-2">{item.type}</Badge>
                          <CardTitle className="text-lg font-medium">{item.title}</CardTitle>
                        </div>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Bookmark className="size-4 fill-current" />
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground">Saved on {item.savedDate}</p>
                    </CardHeader>
                    
                    <CardContent className="pb-3">
                      <p className="text-sm line-clamp-2">{item.preview}</p>
                    </CardContent>
                    
                    <CardFooter className="border-t border-border/60 pt-3 pb-3 flex justify-between">
                      <div className="flex items-center gap-2">
                        <Avatar className="size-6">
                          <AvatarFallback className="text-xs">{item.author.substring(0, 2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{item.author}</span>
                      </div>
                      <Button variant="ghost" size="sm" className="gap-1 h-8">
                        <Eye className="size-4" />
                        <span>View</span>
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="drafts">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Draft Content</h2>
              <Button className="gap-2">
                <Plus className="size-4" />
                <span>New Draft</span>
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {drafts.map((draft, index) => (
                <motion.div
                  key={draft.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 * index }}
                >
                  <Card className="overflow-hidden card-hover border-border/60">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between">
                        <div>
                          <Badge variant="outline" className="mb-2">{draft.type}</Badge>
                          <CardTitle className="text-lg font-medium">{draft.title || "Untitled Draft"}</CardTitle>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">Last edited on {draft.lastEdited}</p>
                    </CardHeader>
                    
                    <CardContent className="pb-3">
                      <p className="text-sm line-clamp-2">{draft.content || "No content yet."}</p>
                    </CardContent>
                    
                    <CardFooter className="border-t border-border/60 pt-3 pb-3 flex justify-between">
                      <Button variant="outline" size="sm" className="gap-1 h-8">
                        <Edit className="size-4" />
                        <span>Edit</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive">
                        <Trash2 className="size-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-12"
      >
        <Card className="border-border/60 overflow-hidden">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-xl">Recent Activity</CardTitle>
              <Button variant="outline" size="sm" className="gap-2">
                <Bell className="size-4" />
                <span>Notification Settings</span>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={activity.id} className="flex items-start gap-4 py-2">
                  <div className={`size-10 rounded-full flex items-center justify-center ${activity.iconBackground}`}>
                    <activity.icon className="size-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{activity.title}</p>
                    <p className="text-sm text-muted-foreground">{activity.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter className="border-t border-border/60 flex justify-center">
            <Button variant="ghost" className="gap-2">
              <BookOpen className="size-4" />
              <span>View All Activity</span>
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
};

// Sample data
const stats = [
  { title: "Questions Asked", value: 12, icon: MessageSquare, iconBackground: "bg-blue-500" },
  { title: "Answers Provided", value: 48, icon: MessageCircle, iconBackground: "bg-green-500" },
  { title: "Best Answers", value: 7, icon: ThumbsUp, iconBackground: "bg-amber-500" },
  { title: "Saved Items", value: 23, icon: Bookmark, iconBackground: "bg-purple-500" },
];

const userQuestions = [
  {
    id: "1",
    title: "What's the best strategy for dollar-cost averaging in the current market?",
    content: "I've been investing $500 monthly into index funds, but with the recent market volatility, I'm wondering if I should adjust my strategy.",
    date: "May 15, 2023",
    status: "Active",
    tags: ["Investing", "DCA", "Market Strategy"],
    likes: 24,
    answers: 7,
    views: 142
  },
  {
    id: "2",
    title: "How to properly allocate assets between traditional and Roth 401(k)?",
    content: "My employer offers both traditional and Roth 401(k) options. I'm 35 years old and trying to optimize for tax efficiency.",
    date: "April 28, 2023",
    status: "Active",
    tags: ["Retirement", "Tax Planning", "401k"],
    likes: 16,
    answers: 5,
    views: 98
  },
  {
    id: "3",
    title: "What's a reasonable emergency fund size for a family of four?",
    content: "We currently have 3 months of expenses saved in our emergency fund. With two young children and only one income source, I'm wondering if we should aim for a larger safety net.",
    date: "March 12, 2023",
    status: "Resolved",
    tags: ["Emergency Fund", "Family Finance", "Budgeting"],
    likes: 32,
    answers: 12,
    views: 215
  },
];

const userAnswers = [
  {
    id: "1",
    questionTitle: "Which crypto wallet offers the best security features in 2023?",
    content: "Based on my research and experience, hardware wallets like Ledger Nano X and Trezor Model T still offer the highest security for crypto assets...",
    date: "May 18, 2023",
    upvotes: 37,
    isBestAnswer: true
  },
  {
    id: "2",
    questionTitle: "How to evaluate startup investment opportunities as an angel investor?",
    content: "As an angel investor who's funded several startups, I recommend focusing on three key areas: 1) The founding team - look for domain expertise, previous startup experience...",
    date: "May 10, 2023",
    upvotes: 24,
    isBestAnswer: false
  },
  {
    id: "3",
    questionTitle: "What's the optimal strategy for paying off student loans while investing?",
    content: "This depends heavily on your loan interest rates and risk tolerance. For loans with interest rates above 5%, I would prioritize those over investing beyond...",
    date: "April 25, 2023",
    upvotes: 19,
    isBestAnswer: false
  },
];

const savedContent = [
  {
    id: "1",
    type: "Question",
    title: "What's the impact of rising interest rates on dividend stocks?",
    preview: "With the Federal Reserve continuing to adjust interest rates, I'm concerned about how this might affect my dividend-focused portfolio...",
    author: "Jessica Williams",
    savedDate: "May 20, 2023"
  },
  {
    id: "2",
    type: "Answer",
    title: "How to build a diversified ETF portfolio with just 3-5 funds",
    preview: "You can create a globally diversified portfolio with just a few ETFs. Start with a total US market fund like VTI (or ITOT), add an international fund like VXUS...",
    author: "Michael Thompson",
    savedDate: "May 16, 2023"
  },
  {
    id: "3",
    type: "Question",
    title: "Best practices for securing cryptocurrency across multiple exchanges",
    preview: "I currently have assets spread across Coinbase, Binance, and Kraken. What's the best approach to securing these accounts beyond 2FA?",
    author: "David Chen",
    savedDate: "May 10, 2023"
  },
];

const drafts = [
  {
    id: "1",
    type: "Question",
    title: "Tax implications of staking rewards for proof-of-stake cryptocurrencies",
    content: "I've been staking Ethereum and some other PoS cryptocurrencies, and I'm confused about how to handle the tax reporting for the rewards...",
    lastEdited: "May 19, 2023"
  },
  {
    id: "2",
    type: "Answer",
    title: "",
    content: "From my experience managing investment properties for over a decade, cash-on-cash return is just one metric to consider...",
    lastEdited: "May 17, 2023"
  },
  {
    id: "3",
    type: "Question",
    title: "Comparing health savings accounts (HSAs) across different providers",
    content: "",
    lastEdited: "May 12, 2023"
  },
  {
    id: "4",
    type: "Answer",
    title: "",
    content: "",
    lastEdited: "May 5, 2023"
  },
];

const recentActivity = [
  {
    id: "1",
    icon: ThumbsUp,
    iconBackground: "bg-green-500",
    title: "Your answer was marked as 'Best Answer'",
    description: "Your response to 'Which crypto wallet offers the best security features in 2023?' was selected as the best answer.",
    time: "2 hours ago"
  },
  {
    id: "2",
    icon: MessageCircle,
    iconBackground: "bg-blue-500",
    title: "New comment on your answer",
    description: "Michael replied to your answer about startup investment evaluation.",
    time: "Yesterday"
  },
  {
    id: "3",
    icon: MessageSquare,
    iconBackground: "bg-purple-500",
    title: "New answer to your question",
    description: "Sarah provided a new answer to your question about dollar-cost averaging strategies.",
    time: "2 days ago"
  },
];

export default ManagePage;
