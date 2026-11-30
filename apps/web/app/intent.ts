const destinations = ["/", "/dashboard", "/projects", "/research", "/ecosystems/new", "/claim-company"];

export function accountDestination(value: unknown) {
  return typeof value === "string" && destinations.includes(value) ? value : "/";
}

export const roles = [
  ["researcher", "Researcher"],
  ["organizer", "Event Organizer"],
  ["founder", "A Founder"],
  ["student", "Student"],
  ["investor", "Investor"],
  ["mentor", "Mentor"],
  ["representative", "Organisation representative"],
] as const;

export const goals = [
  ["research", "Research Companies"],
  ["connect", "Connect With Founders"],
  ["organize", "Organize an Event"],
  ["list", "List Your Own Company"],
  ["events", "Find Ongoing or Upcoming Events"],
  ["alumni", "Discover College Alumni"],
  ["explore", "Just to Roam and Explore"],
] as const;

export function readIntent(role: string | string[] | undefined, selected: string | string[] | undefined) {
  const chosen = new Set(typeof selected === "string" ? [selected] : selected ?? []);
  const validGoals = goals.map(([key]) => key).filter((key) => chosen.has(key));
  if (!roles.some(([key]) => key === role) || typeof role !== "string" ||
      !validGoals.length || chosen.size !== validGoals.length) return null;
  const portal = validGoals.includes("list") ? "founder" : validGoals.includes("alumni") ? "student" : "general";
  return { role, goals: validGoals, portal };
}

export function intentQuery(intent: NonNullable<ReturnType<typeof readIntent>>) {
  const query = new URLSearchParams({ role: intent.role });
  for (const goal of intent.goals) query.append("goal", goal);
  return query;
}
