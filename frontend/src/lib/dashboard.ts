import {
  NotebookPen,
  Code2,
  Bot,
  Bookmark,
  FolderPlus,
} from "lucide-react";

import type { CommonDataFormat, ContinueData, DashboardStat, StreakData, UpcomingTaskData } from "@/types";
import { ActivityData } from "@/types";

export const dashboardStats: DashboardStat[] = [
  {
    id: "notes",
    title: "Notes",
    count: 42,
    description: "Personal knowledge base",
    change: {
      value: 12,
      label: "from last week",
    },
    icon: NotebookPen,
    accent: {
      bg: "bg-violet-500/10",
      icon: "text-violet-400",
      chart: "text-violet-500",
    },
  },
  {
    id: "snippets",
    title: "Snippets",
    count: 67,
    description: "Saved code snippets",
    change: {
      value: 8,
      label: "from last week",
    },
    icon: Code2,
    accent: {
      bg: "bg-blue-500/10",
      icon: "text-blue-400",
      chart: "text-blue-500",
    },
  },
  {
    id: "ai-chats",
    title: "AI Chats",
    count: 28,
    description: "Conversations with AI",
    change: {
      value: 15,
      label: "from last week",
    },
    icon: Bot,
    accent: {
      bg: "bg-green-500/10",
      icon: "text-green-400",
      chart: "text-green-500",
    },
  },
  {
    id: "bookmarks",
    title: "Bookmarks",
    count: 19,
    description: "Saved resources",
    change: {
      value: 5,
      label: "from last week",
    },
    icon: Bookmark,
    accent: {
      bg: "bg-amber-500/10",
      icon: "text-amber-400",
      chart: "text-amber-500",
    },
  },
];


export const quickActions: CommonDataFormat[] = [
  {
    title: "New Note",
    href: "/notes/new",
    icon: "note",
  },
  {
    title: "Snippet",
    href: "/snippets/new",
    icon: "snippet",
  },
  {
    title: "Ask AI",
    href: "/ai",
    icon: "chat",
  },
  {
    title: "Project",
    href: "/projects/new",
    icon: "project",
  },
];



export const recentActivities: ActivityData[] = [
  {
    id: 1,
    type: "note",
    title: "React Server Components",
    action: "Updated note",
    time: "2h ago",
  },
  {
    id: 2,
    type: "snippet",
    title: "useDebounce.ts",
    action: "Saved snippet",
    time: "Yesterday",
  },
  {
    id: 3,
    type: "chat",
    title: "Explain Docker Volumes",
    action: "AI Conversation",
    time: "Yesterday",
  },
  {
    id: 4,
    type: "project",
    title: "DeveloperOS",
    action: "Project updated",
    time: "3d ago",
  },
  {
    id: 5,
    type: "chat",
    title: "Explain Docker Volumes",
    action: "AI Conversation",
    time: "Yesterday",
  },
  {
    id: 6,
    type: "project",
    title: "DeveloperOS",
    action: "Project updated",
    time: "3d ago",
  },
];


import { ProjectOverviewData } from "@/types";

export const projectsOverviewData: ProjectOverviewData[] = [
  {
    id: 1,
    title: "DeveloperOS",
    description: "AI-powered productivity workspace",
    completedTasks: 12,
    totalTasks: 15,
    updatedAt: "2h ago",
    status: "active",
  },
  {
    id: 2,
    title: "Finance Tracker",
    description: "Personal finance management app",
    completedTasks: 9,
    totalTasks: 20,
    updatedAt: "Yesterday",
    status: "active",
  },
  {
    id: 3,
    title: "Portfolio Website",
    description: "Personal portfolio & blog",
    completedTasks: 3,
    totalTasks: 12,
    updatedAt: "3d ago",
    status: "inactive",
  },
];


export const upcomingTasks: UpcomingTaskData[] = [
  {
    id: 1,
    title: "Finish authentication flow",
    priority: "high",
    due: "Today",
    completed: false,
  },
  {
    id: 2,
    title: "Write API tests",
    priority: "medium",
    due: "Tomorrow",
    completed: false,
  },
  {
    id: 3,
    title: "Deploy v0.2",
    priority: "low",
    due: "Jul 15",
    completed: false,
  },
  {
    id: 4,
    title: "Update project documentation",
    priority: "low",
    due: "Jul 16",
    completed: false,
  },
];


export const continueData: ContinueData[] = [
  {
    id: 1,
    type: "note",
    title: "React Server Components",
    subtitle: "Last edited",
    updatedAt: "2h ago",
  },
  {
    id: 2,
    type: "chat",
    title: "Explain Docker Volumes",
    subtitle: "AI Chat",
    updatedAt: "Yesterday",
  },
  {
    id: 3,
    type: "project",
    title: "DeveloperOS",
    subtitle: "Authentication Module",
    updatedAt: "3d ago",
  },
];

export const streakData: StreakData = {
  days: [
    { day: "M", completed: true },
    { day: "T", completed: true },
    { day: "W", completed: true },
    { day: "T", completed: true },
    { day: "F", completed: true },
    { day: "S", completed: false },
    { day: "S", completed: false },
  ],
};