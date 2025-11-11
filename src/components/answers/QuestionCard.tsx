
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, MessageCircle, ThumbsUp } from "lucide-react";
import { motion } from "framer-motion";
import { Question } from "@/data/questionsData";

interface QuestionCardProps {
  question: Question;
}

export function QuestionCard({ question }: QuestionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="mb-8 overflow-hidden border-border/60">
        <CardHeader className="pb-4">
          <div className="flex justify-between items-start gap-4">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>{question.author.substring(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div>
                <div className="text-sm text-muted-foreground">{question.author} • {question.date}</div>
                <CardTitle className="text-2xl font-medium mt-1">
                  {question.title}
                </CardTitle>
              </div>
            </div>
            <Badge variant="outline" className="flex gap-1 items-center">
              <Clock className="size-3" />
              <span>Active</span>
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="pb-4">
          {question.content.split('\n\n').map((paragraph, i) => (
            <p key={i} className="text-[15px] leading-relaxed mt-4 first:mt-0">
              {paragraph}
            </p>
          ))}
          <div className="flex flex-wrap gap-2 mt-6">
            {question.tags.map(tag => (
              <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
          </div>
        </CardContent>

        <CardFooter className="py-3 border-t border-border/60">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="gap-2">
              <ThumbsUp className="size-4" />
              <span>{question.likes}</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-2">
              <MessageCircle className="size-4" />
              <span>{question.answers} answers</span>
            </Button>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
