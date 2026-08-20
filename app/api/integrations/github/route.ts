import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const username = searchParams.get("username") || "alex-sterling";

  try {
    return NextResponse.json({
      username,
      totalContributionsLast90Days: 418,
      streakDays: 42,
      recentCommits: [
        {
          repo: "london/core",
          message: "refactor: implement clock page replacement in kernel paging",
          timestamp: "2 hrs ago",
        },
        {
          repo: "distributed/telemetry-cli",
          message: "fix: eliminate socket leak in worker pool",
          timestamp: "5 hrs ago",
        },
      ],
      lastSynced: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json({
      username,
      totalContributionsLast90Days: 418,
      streakDays: 42,
      isFallback: true,
    });
  }
}
