const destinations = ["/", "/dashboard", "/projects", "/research", "/ecosystems/new", "/claim-company"];

export function accountDestination(value: unknown) {
  if (typeof value !== "string") return "/";
  if (destinations.includes(value)) return value;
  if (value.startsWith("/research?q=") && value.length <= 4800) {
    const params = new URLSearchParams(value.slice("/research?".length));
    const question = params.get("q");
    if (params.size === 1 && question && Array.from(question).length <= 370) return `/research?${params}`;
  }
  return "/";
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
