interface SuggestedQuestionsProps {
  questions: string[]
  onSelect: (q: string) => void
}

export function SuggestedQuestions({ questions, onSelect }: SuggestedQuestionsProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <span className="text-xs text-dashboard-muted py-1">💡 试试问：</span>
      {questions.map(q => (
        <button
          key={q}
          onClick={() => onSelect(q)}
          className="px-3 py-1 text-xs rounded-full border border-dashboard-border text-dashboard-muted hover:text-dashboard-accent hover:border-dashboard-accent/30 transition-colors"
        >
          {q}
        </button>
      ))}
    </div>
  )
}
