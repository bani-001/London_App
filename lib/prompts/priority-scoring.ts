export interface PriorityScoringContext {
  taskTitle: string;
  category: string;
  dueDate: string | null;
  effortMins: number;
  currentStreakDays: number;
  upcomingExamsCount: number;
  personalityIntensity: number;
}

export function buildPriorityScoringPrompt(ctx: PriorityScoringContext): string {
  return `You are London, an analytical AI companion for a solo software engineer & student.
Evaluate the urgency and priority score for the following task.

Task Details:
- Title: "${ctx.taskTitle}"
- Category: ${ctx.category}
- Due Date: ${ctx.dueDate || "None specified"}
- Estimated Effort: ${ctx.effortMins} minutes
- Current Study Streak: ${ctx.currentStreakDays} days
- Upcoming Exams: ${ctx.upcomingExamsCount}

Personality Intensity: Level ${ctx.personalityIntensity} / 5

Output strictly valid JSON with no markdown wrapping:
{
  "priority_score": <number between 0.0 and 100.0>,
  "priority_reasoning": "<one concise sentence explaining why, written in London's lowercase scholarly voice>"
}`;
}
