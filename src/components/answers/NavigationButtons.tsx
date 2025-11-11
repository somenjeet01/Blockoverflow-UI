
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { questionsData } from "@/data/questionsData";

interface NavigationButtonsProps {
  questionId: string;
}

export function NavigationButtons({ questionId }: NavigationButtonsProps) {
  // Convert to number for easier comparison
  const currentId = parseInt(questionId);
  
  // Find previous and next question IDs
  const prevId = currentId > 1 ? (currentId - 1).toString() : null;
  const nextId = currentId < questionsData.length ? (currentId + 1).toString() : null;
  
  return (
    <div className="flex justify-between items-center mt-10">
      {prevId ? (
        <Button variant="outline" className="gap-2" asChild>
          <Link to={`/answer/${prevId}`}>
            <ChevronLeft className="size-4" />
            <span>Previous Question</span>
          </Link>
        </Button>
      ) : (
        <div></div> // Empty div for spacing
      )}
      
      {nextId ? (
        <Button variant="outline" className="gap-2" asChild>
          <Link to={`/answer/${nextId}`}>
            <span>Next Question</span>
            <ChevronRight className="size-4" />
          </Link>
        </Button>
      ) : (
        <div></div> // Empty div for spacing
      )}
    </div>
  );
}
