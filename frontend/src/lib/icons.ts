// lib/icons.ts
import { NotebookPen, Code2, Bot, FolderPlus } from "lucide-react";
export type IconName =
  | "note"
  | "snippet"
  | "chat"
  | "project";

export const iconMap = {
  note: NotebookPen,
  snippet: Code2,
  chat: Bot,
  project: FolderPlus,
} as const;

