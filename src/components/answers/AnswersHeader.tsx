
interface AnswersHeaderProps {
  count: number;
  sortMethod: "upvotes" | "recent";
  onSortChange: (method: string) => void;
}

export function AnswersHeader({ count, sortMethod, onSortChange }: AnswersHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-xl font-semibold">{count} {count === 1 ? 'Answer' : 'Answers'}</h2>
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Sort by:</span>
        <select 
          className="text-sm bg-transparent border-none focus:outline-none focus:ring-0"
          value={sortMethod}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="upvotes">Most Upvoted</option>
          <option value="recent">Recent</option>
        </select>
      </div>
    </div>
  );
}
