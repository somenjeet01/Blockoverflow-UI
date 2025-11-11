
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, Send } from "lucide-react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { QuestionCard } from "@/components/answers/QuestionCard";
import { AnswersHeader } from "@/components/answers/AnswersHeader";
import { AnswerCard } from "@/components/answers/AnswerCard";
import { AnswerInput } from "@/components/answers/AnswerInput";
import { NavigationButtons } from "@/components/answers/NavigationButtons";
import { questionsData } from "@/data/questionsData";
import { answersData, Answer } from "@/data/answersData";
import { toast } from "sonner";

const AnswersPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [question, setQuestion] = useState(questionsData[0]);
  const [answers, setAnswers] = useState(answersData);
  const [newAnswer, setNewAnswer] = useState("");
  const [sortMethod, setSortMethod] = useState<"upvotes" | "recent">("upvotes");

  // Find the question based on the ID from the URL
  useEffect(() => {
    const questionId = id || "1";
    const foundQuestion = questionsData.find(q => q.id === questionId);
    if (foundQuestion) {
      setQuestion(foundQuestion);
    } else {
      // Redirect to the first question if the requested one doesn't exist
      navigate("/answer/1");
    }
  }, [id, navigate]);

  // Sort answers based on the selected method
  const sortedAnswers = [...answers].sort((a, b) => {
    if (sortMethod === "upvotes") {
      return b.votes - a.votes;
    } else {
      // Assuming 'date' is in a format that can be compared chronologically
      return a.date.localeCompare(b.date);
    }
  });

  // Handle submitting a new answer
  const handleSubmitAnswer = () => {
    if (!newAnswer.trim()) {
      toast.error("Please enter your answer");
      return;
    }

    // Create a new answer object
    const newAnswerObj: Answer = {
      id: `new-${Date.now()}`,
      author: "You",
      authorAvatar: "",
      isVerified: false,
      date: "Just now",
      content: newAnswer,
      votes: 0,
      isBest: false
    };

    // Add the new answer to the list
    setAnswers(prev => [newAnswerObj, ...prev]);
    setNewAnswer("");
    toast.success("Your answer has been submitted");
  };

  // Handle vote
  const handleVote = (answerId: string, increment: number) => {
    setAnswers(prev => 
      prev.map(answer => 
        answer.id === answerId 
          ? { ...answer, votes: answer.votes + increment } 
          : answer
      )
    );
  };

  // Select the best answer
  const handleSelectBest = (answerId: string) => {
    setAnswers(prev => 
      prev.map(answer => ({ 
        ...answer, 
        isBest: answer.id === answerId 
      }))
    );
    toast.success("Best answer selected");
  };

  return (
    <div className="container-custom py-12">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Button variant="ghost" size="sm" asChild className="mb-6">
            <Link to="/" className="flex items-center gap-1 text-muted-foreground">
              <ArrowLeft className="size-4" />
              <span>Back to Questions</span>
            </Link>
          </Button>
        </motion.div>

        <QuestionCard question={question} />

        <div className="mb-8">
          <AnswersHeader 
            count={answers.length} 
            sortMethod={sortMethod} 
            onSortChange={(method) => setSortMethod(method as "upvotes" | "recent")} 
          />
          {sortedAnswers.map((answer, index) => (
            <AnswerCard 
              key={answer.id} 
              answer={answer} 
              index={index}
              onVote={handleVote} 
              onSelectBest={handleSelectBest}
            />
          ))}
        </div>

        <AnswerInput 
          value={newAnswer} 
          onChange={setNewAnswer} 
          onSubmit={handleSubmitAnswer} 
        />
        
        <NavigationButtons questionId={id || "1"} />
      </div>
    </div>
  );
};

export default AnswersPage;
