export interface DemoTeamMember {
  id: string;
  name: string;
  role: "Manager" | "Agent";
  teamId: string;
  teamName: string;
  status: "Online" | "Away" | "Offline";
  activeConversations: number;
  maxCapacity: number;
  email: string;
}

export interface DemoTeam {
  id: string;
  name: string;
  description: string;
  assignedChannels: string[];
  activeChats: number;
  unassignedQueue: number;
}

export const DEMO_TEAMS: DemoTeam[] = [
  {
    id: "team-support",
    name: "Customer Support",
    description: "Handles post-purchase inquiries, order tracking, and issue resolution.",
    assignedChannels: ["WhatsApp – Support Number", "Facebook – Noxira Support", "Instagram – Noxira Official"],
    activeChats: 14,
    unassignedQueue: 3,
  },
  {
    id: "team-sales",
    name: "Sales",
    description: "Manages pre-sales product questions, bulk quotes, and storefront inquiries.",
    assignedChannels: ["Facebook – Noxira Store", "WhatsApp – Sales Number", "Instagram – Noxira Fashion"],
    activeChats: 9,
    unassignedQueue: 2,
  },
];

export const DEMO_TEAM_MEMBERS: DemoTeamMember[] = [
  {
    id: "tm-1",
    name: "Rohan Verma",
    role: "Manager",
    teamId: "team-support",
    teamName: "Customer Support",
    status: "Online",
    activeConversations: 4,
    maxCapacity: 15,
    email: "rohan.verma@noxira.demo",
  },
  {
    id: "tm-2",
    name: "Priya Nair",
    role: "Agent",
    teamId: "team-support",
    teamName: "Customer Support",
    status: "Online",
    activeConversations: 6,
    maxCapacity: 12,
    email: "priya.nair@noxira.demo",
  },
  {
    id: "tm-3",
    name: "Aarav Mehta",
    role: "Agent",
    teamId: "team-support",
    teamName: "Customer Support",
    status: "Away",
    activeConversations: 4,
    maxCapacity: 10,
    email: "aarav.mehta@noxira.demo",
  },
  {
    id: "tm-4",
    name: "Rahul Sharma",
    role: "Manager",
    teamId: "team-sales",
    teamName: "Sales",
    status: "Online",
    activeConversations: 5,
    maxCapacity: 15,
    email: "rahul.sharma@noxira.demo",
  },
  {
    id: "tm-5",
    name: "Neha Singh",
    role: "Agent",
    teamId: "team-sales",
    teamName: "Sales",
    status: "Online",
    activeConversations: 4,
    maxCapacity: 12,
    email: "neha.singh@noxira.demo",
  },
];
