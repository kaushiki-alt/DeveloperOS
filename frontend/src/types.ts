import type { LucideIcon } from "lucide-react";
import { IconName } from "./lib/icons";

export type CommonDataFormat = {
  title: string;
  href: string;
  icon: IconName;

}

export type DashboardStat = {
  id: string;
  title: string;
  count: number;
  description: string;
  icon: LucideIcon;
  change: {
    value: number;
    label: string;
  };
  accent: {
    bg: string;
    icon: string;
    chart: string;
  };
};

export type ActivityData = {
  id: number,
  type: IconName,
  title: string,
  action: string,
  time: string,
}

export type ProjectStatus = "active" | "inactive";

export type ProjectOverviewData = {
  id: number;
  title: string;
  description: string;
  completedTasks: number;
  totalTasks: number;
  updatedAt: string;
  status: ProjectStatus;
};

export type TaskPriority =
  | "high"
  | "medium"
  | "low";

export type UpcomingTaskData = {
  id: number;
  title: string;
  priority: TaskPriority;
  due: string;
  completed: boolean;
};

export type ContinueType =
  | "note"
  | "snippet"
  | "chat"
  | "project";

export type ContinueData = {
  id: number;
  type: ContinueType;
  title: string;
  subtitle: string;
  updatedAt: string;
};


export type StreakDay = {
  day: "M" | "T" | "W" | "T" | "F" | "S" | "S";
  completed: boolean;
};

export type StreakData = {
  days: StreakDay[];
};

export type NoteTag = {
  id: string;
  name: string;
  category: "frontend" | "backend" | "database" | "devops" | "ai";
};

export type NoteData = {
  id: string;
  title: string;
  preview: string;
  tags: NoteTag[];
  pinned: boolean;
  updatedAt: string;
};

export type SaveStatus = "saved" | "saving" | "unsaved" | "error";

export type ToolbarItem = {
  id: string;
  icon: LucideIcon;
  label: string;
  value: string;
  group: "heading" | "text" | "code" | "insert" | "list";
};