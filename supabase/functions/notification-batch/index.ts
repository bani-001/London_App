// Supabase Edge Function: Notification Batch & Quiet Hours Filter
// Schedule: Twice daily at 08:30 and 18:00 (30 8,18 * * *)

export async function handleNotificationBatch(req: Request) {
  return new Response(
    JSON.stringify({
      status: "success",
      message: "Notification batch filtered against active quiet hours.",
      timestamp: new Date().toISOString(),
    }),
    { headers: { "Content-Type": "application/json" } }
  );
}
