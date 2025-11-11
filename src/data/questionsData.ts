
export interface Question {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  tags: string[];
  likes: number;
  answers: number;
  authorInitials?: string;
}

// Sample data for questions
export const questionsData: Question[] = [
  {
    id: "1",
    title: "What's the best strategy for dollar-cost averaging in the current market?",
    content: "I've been investing $500 monthly into index funds, but with the recent market volatility, I'm wondering if I should adjust my strategy. Should I increase my contributions during dips or stay consistent regardless of market conditions?\n\nMy current allocation is 70% in a total market index fund, 20% in an international fund, and 10% in bonds. I'm in my early 30s with a long investment horizon.",
    author: "Alex Johnson",
    date: "2 hours ago",
    tags: ["Investing", "DCA", "Market Strategy"],
    likes: 24,
    answers: 7
  },
  {
    id: "2",
    title: "How to properly allocate assets between traditional and Roth 401(k)?",
    content: "My employer offers both traditional and Roth 401(k) options. I'm 35 years old and trying to optimize for tax efficiency. What factors should I consider when deciding how to split my contributions between these two options?\n\nI'm currently in the 24% tax bracket but expect to be in a higher bracket later in my career. I'm trying to balance current tax benefits with future tax-free growth.",
    author: "Morgan Smith",
    date: "Yesterday",
    tags: ["Retirement", "Tax Planning", "401k"],
    likes: 16,
    answers: 5
  },
  {
    id: "3",
    title: "What's a reasonable emergency fund size for a family of four?",
    content: "We currently have 3 months of expenses saved in our emergency fund. With two young children and only one income source, I'm wondering if we should aim for a larger safety net. What's considered adequate in our situation?\n\nOur monthly expenses are about $6,000 including mortgage, utilities, food, and other necessities. One of us is a stay-at-home parent, and the other works in a relatively stable industry.",
    author: "Jamie Williams",
    date: "3 days ago",
    tags: ["Emergency Fund", "Family Finance", "Budgeting"],
    likes: 32,
    answers: 12
  },
  {
    id: "4",
    title: "Best wallet solutions for managing multiple cryptocurrencies?",
    content: "I've started diversifying into several cryptocurrencies (BTC, ETH, SOL, and a few smaller projects). What wallet solutions do you recommend that offer good security while allowing easy management of multiple assets?\n\nI'm particularly concerned about security features like 2FA, backup options, and ease of use across devices. Any recommendations from those with experience managing diverse crypto portfolios?",
    author: "Taylor Chen",
    date: "5 days ago",
    tags: ["Crypto", "Wallet", "Security"],
    likes: 41,
    answers: 18
  },
];
