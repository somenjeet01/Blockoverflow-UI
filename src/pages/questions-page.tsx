
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { ChevronRight, PlusCircle, MessageCircle, ThumbsUp, Bookmark, Filter, Search, X, SortAsc, SortDesc } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { questionsData } from "@/data/questionsData";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const QuestionsPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [newQuestion, setNewQuestion] = useState("");
  const [newQuestionTitle, setNewQuestionTitle] = useState("");
  const [filteredQuestions, setFilteredQuestions] = useState(questionsData);
  const [tagInput, setTagInput] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showTagInput, setShowTagInput] = useState(false);
  
  // Filter state
  const [filterTags, setFilterTags] = useState<string[]>([]);
  const [sortOrder, setSortOrder] = useState<"recent" | "likes" | "answers">("recent");
  
  // Get all unique tags from questions
  const allTags = Array.from(
    new Set(
      questionsData.flatMap(question => question.tags)
    )
  ).sort();
  
  // Common tags suggestions
  const suggestedTags = ["Investing", "Retirement", "Tax Planning", "Crypto", "Budgeting", "Savings", "Real Estate", "Insurance"];
  
  // Filter and sort questions
  const applyFilters = () => {
    let results = [...questionsData];
    
    // Filter by search query
    if (searchQuery.trim()) {
      const lowercaseQuery = searchQuery.toLowerCase();
      results = results.filter(
        question => 
          question.title.toLowerCase().includes(lowercaseQuery) || 
          question.content.toLowerCase().includes(lowercaseQuery) ||
          question.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
      );
    }
    
    // Filter by selected tags
    if (filterTags.length > 0) {
      results = results.filter(question => 
        filterTags.some(tag => question.tags.includes(tag))
      );
    }
    
    // Sort results
    switch (sortOrder) {
      case "likes":
        results = results.sort((a, b) => b.likes - a.likes);
        break;
      case "answers":
        results = results.sort((a, b) => b.answers - a.answers);
        break;
      case "recent":
      default:
        // Assuming most recent is at the beginning of the array
        // In a real app you'd have timestamps and sort by date
        break;
    }
    
    setFilteredQuestions(results);
    
    if (results.length === 0) {
      toast.info("No questions found matching your criteria.");
    }
  };
  
  // Handle search
  const handleSearch = () => {
    applyFilters();
  };
  
  // Toggle a tag in the filter
  const toggleFilterTag = (tag: string) => {
    setFilterTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag) 
        : [...prev, tag]
    );
  };
  
  // Reset all filters
  const resetFilters = () => {
    setFilterTags([]);
    setSortOrder("recent");
    setSearchQuery("");
    setFilteredQuestions(questionsData);
    toast.info("Filters reset");
  };
  
  // Add a tag to the selected tags
  const addTag = (tag: string) => {
    const formattedTag = tag.trim();
    if (formattedTag && !selectedTags.includes(formattedTag) && selectedTags.length < 5) {
      setSelectedTags([...selectedTags, formattedTag]);
      setTagInput("");
    } else if (selectedTags.length >= 5) {
      toast.warning("You can only add up to 5 tags per question.");
    }
  };
  
  // Remove a tag from the selected tags
  const removeTag = (tagToRemove: string) => {
    setSelectedTags(selectedTags.filter(tag => tag !== tagToRemove));
  };
  
  // Handle tag input key press
  const handleTagKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      addTag(tagInput);
    }
  };
  
  // Handle posting a new question
  const handlePostQuestion = () => {
    if (!newQuestionTitle.trim()) {
      toast.error("Please enter a question title");
      return;
    }
    
    if (!newQuestion.trim()) {
      toast.error("Please enter question details");
      return;
    }
    
    // In a real app, we would add the new question to the database
    // For now, we'll just add it to the local state
    const newQuestionObject = {
      id: (filteredQuestions.length + 1).toString(),
      title: newQuestionTitle,
      content: newQuestion,
      author: "You",
      date: "Just now",
      tags: selectedTags.length > 0 ? selectedTags : ["General"],
      likes: 0,
      answers: 0
    };
    
    const updatedQuestions = [newQuestionObject, ...filteredQuestions];
    setFilteredQuestions(updatedQuestions);
    
    // Reset form
    setNewQuestion("");
    setNewQuestionTitle("");
    setSelectedTags([]);
    setShowTagInput(false);
    
    toast.success("Question posted successfully!");
  };
  
  // Handle card click to navigate to answer page
  const handleQuestionCardClick = (questionId: string) => {
    navigate(`/answer/${questionId}`);
  };
  
  return (
    <div className="container-custom py-12">
      <section className="mb-16">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 transition-colors">Community Questions</Badge>
          <h1 className="heading-1 mb-4">Discover and Discuss</h1>
          <p className="subtitle max-w-2xl mx-auto">
            Explore insightful questions from the community, share your knowledge, and get expert answers to your financial inquiries.
          </p>
        </motion.div>
        
        <motion.div 
          className="max-w-3xl mx-auto glass rounded-2xl p-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex flex-col space-y-4">
            <Input
              type="text"
              placeholder="What's your question title?"
              className="text-lg font-medium"
              value={newQuestionTitle}
              onChange={(e) => setNewQuestionTitle(e.target.value)}
            />
            <Textarea 
              placeholder="Provide details about your question..."
              className="resize-none text-base"
              rows={4}
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
            />
            
            {/* Tags section */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                {selectedTags.map(tag => (
                  <Badge key={tag} variant="secondary" className="px-2 py-1 gap-1 items-center">
                    {tag}
                    <button 
                      onClick={() => removeTag(tag)} 
                      className="ml-1 rounded-full hover:bg-secondary-foreground/10"
                    >
                      <X className="size-3" />
                    </button>
                  </Badge>
                ))}
                
                {selectedTags.length < 5 && !showTagInput && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="gap-1 text-xs h-7"
                    onClick={() => setShowTagInput(true)}
                  >
                    <span>#</span> Add Tag
                  </Button>
                )}
                
                {showTagInput && (
                  <div className="flex">
                    <Input
                      type="text"
                      placeholder="Add a tag..."
                      className="text-sm h-7 w-32"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={handleTagKeyPress}
                      autoFocus
                      onBlur={() => {
                        if (!tagInput) setShowTagInput(false);
                      }}
                    />
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="h-7 px-2 ml-1"
                      onClick={() => {
                        if (tagInput) addTag(tagInput);
                        else setShowTagInput(false);
                      }}
                    >
                      Add
                    </Button>
                  </div>
                )}
              </div>
              
              {/* Tag suggestions */}
              {selectedTags.length < 5 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="text-xs text-muted-foreground pt-1">Suggested:</span>
                  {suggestedTags
                    .filter(tag => !selectedTags.includes(tag))
                    .slice(0, 5)
                    .map(tag => (
                      <Button 
                        key={tag} 
                        variant="outline" 
                        size="sm" 
                        className="text-xs h-7 px-2"
                        onClick={() => addTag(tag)}
                      >
                        {tag}
                      </Button>
                    ))
                  }
                </div>
              )}
            </div>
            
            <div className="flex justify-between items-center pt-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>•</span>
                <span>Keep it clear and specific</span>
              </div>
              <Button 
                className="gap-2"
                onClick={handlePostQuestion}
              >
                <PlusCircle className="size-4" />
                <span>Post Question</span>
              </Button>
            </div>
          </div>
        </motion.div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <h2 className="heading-3">Recent Questions</h2>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search questions..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyUp={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            
            <div className="flex gap-2">
              <Select 
                value={sortOrder} 
                onValueChange={(value) => {
                  setSortOrder(value as "recent" | "likes" | "answers");
                  setTimeout(applyFilters, 0);
                }}
              >
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">
                    <div className="flex items-center gap-2">
                      <SortDesc className="size-4" />
                      <span>Recent</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="likes">
                    <div className="flex items-center gap-2">
                      <ThumbsUp className="size-4" />
                      <span>Most Liked</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="answers">
                    <div className="flex items-center gap-2">
                      <MessageCircle className="size-4" />
                      <span>Most Answered</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <Filter className="size-4" />
                    <span>Filter</span>
                    {filterTags.length > 0 && (
                      <Badge variant="secondary" className="ml-1 rounded-full px-1.5 py-0 text-xs">
                        {filterTags.length}
                      </Badge>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 max-h-[60vh] overflow-auto" align="end">
                  <DropdownMenuLabel>Filter by Tags</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    {allTags.map(tag => (
                      <DropdownMenuItem 
                        key={tag}
                        className={`flex items-center gap-2 ${filterTags.includes(tag) ? 'bg-accent' : ''}`}
                        onClick={() => {
                          toggleFilterTag(tag);
                          setTimeout(applyFilters, 0);
                        }}
                      >
                        <span className="flex-1">{tag}</span>
                        {filterTags.includes(tag) && <X className="size-3" />}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full justify-center mt-2"
                    onClick={resetFilters}
                  >
                    Reset Filters
                  </Button>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 gap-6">
          {filteredQuestions.map((question, index) => (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * index }}
            >
              <Card 
                className="overflow-hidden card-hover border-border/60 cursor-pointer transition-all hover:shadow-md"
                onClick={() => handleQuestionCardClick(question.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-full bg-secondary/80 flex items-center justify-center">
                        <span className="font-medium text-sm">{question.author.substring(0, 2).toUpperCase()}</span>
                      </div>
                      <div>
                        <CardTitle className="text-xl font-medium">{question.title}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm text-muted-foreground">{question.author}</span>
                          <span className="text-muted-foreground">•</span>
                          <span className="text-sm text-muted-foreground">{question.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex">
                      <Button variant="ghost" size="icon" className="rounded-full">
                        <Bookmark className="size-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pb-3">
                  <p className="text-[15px] leading-relaxed line-clamp-2">{question.content}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {question.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="rounded-full">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                
                <CardFooter className="flex justify-between py-3 border-t border-border/60">
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
                      <ThumbsUp className="size-4" />
                      <span>{question.likes}</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
                      <MessageCircle className="size-4" />
                      <span>{question.answers} answers</span>
                    </Button>
                  </div>
                  <Button variant="ghost" size="sm" className="gap-1" asChild>
                    <Link to={`/answer/${question.id}`}>
                      <span>View</span>
                      <ChevronRight className="size-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
        
        {filteredQuestions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No questions found. Try a different search or be the first to ask!</p>
          </div>
        )}
        
        <div className="mt-10 flex justify-center">
          <Button variant="outline" className="gap-2">
            <span>Load More</span>
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default QuestionsPage;
