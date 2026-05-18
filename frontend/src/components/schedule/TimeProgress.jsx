import { Progress } from "@/components/ui/progress"

export function TimeProgress({ progressValue, progressText }) {
  return (
    <div className="space-y-1.5">
      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
        <Progress
          value={progressValue}
          className="h-full bg-transparent"
          indicatorClassName="bg-green-300 rounded-full transition-all duration-500"
        />
      </div>
      <p className="text-xs text-muted-foreground font-medium">{progressText}</p>
    </div>
  )
}
