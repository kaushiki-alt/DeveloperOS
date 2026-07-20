import { NoteData, ToolbarItem } from "@/types";

export const noteFilterOptions = [
  "All Notes",
  "Pinned",
  "Archived",
  "Frontend",
  "Backend",
  "AI",
];

export const noteSortOptions = [
  "Newest",
  "Oldest",
  "Recently Edited",
  "A-Z",
];

export const noteTagStyles = {
  frontend: "bg-sky-500/15 text-sky-400",
  backend: "bg-orange-500/15 text-orange-400",
  database: "bg-violet-500/15 text-violet-400",
  devops: "bg-cyan-500/15 text-cyan-400",
  ai: "bg-fuchsia-500/15 text-fuchsia-400",
} as const;



export const notesData: NoteData[] = 
[
  {
    id: "1",
    title: "React Server Components",
    preview:
      "Understanding the concept of RSC, streaming and how it improves performance in modern React applications.",
    pinned: true,
    updatedAt: "2h ago",
    tags: [
      {
        id: "react",
        name: "React",
        category: "frontend",
      },
    ],
  },

  {
    id: "2",
    title: "Next.js App Router Best Practices",
    preview:
      "Key patterns for building scalable applications with the App Router in Next.js 15.",
    pinned: false,
    updatedAt: "Yesterday",
    tags: [
      {
        id: "next",
        name: "Next.js",
        category: "frontend",
      },
      {
        id: "app-router",
        name: "App Router",
        category: "frontend",
      },
    ],
  },

  {
    id: "3",
    title: "API Rate Limiting with Redis",
    preview:
      "Implementing a robust rate limiter using Redis and sliding window algorithms.",
    pinned: false,
    updatedAt: "2 days ago",
    tags: [
      {
        id: "redis",
        name: "Redis",
        category: "database",
      },
      {
        id: "backend",
        name: "Backend",
        category: "backend",
      },
    ],
  },

  {
    id: "4",
    title: "Tailwind CSS v4 Notes",
    preview:
      "New features, migration guide and utility-first improvements introduced in Tailwind CSS v4.",
    pinned: false,
    updatedAt: "3 days ago",
    tags: [
      {
        id: "tailwind",
        name: "Tailwind",
        category: "frontend",
      },
      {
        id: "css",
        name: "CSS",
        category: "frontend",
      },
    ],
  },

  {
    id: "5",
    title: "Prompt Engineering Patterns",
    preview:
      "Collection of reusable prompting techniques for LLM applications and AI assistants.",
    pinned: true,
    updatedAt: "Last week",
    tags: [
      {
        id: "prompt",
        name: "Prompting",
        category: "ai",
      },
      {
        id: "llm",
        name: "LLM",
        category: "ai",
      },
    ],
  },

  {
    id: "6",
    title: "Docker Compose for Local Development",
    preview:
      "Using Docker Compose to orchestrate containers for full-stack development.",
    pinned: false,
    updatedAt: "Last week",
    tags: [
      {
        id: "docker",
        name: "Docker",
        category: "devops",
      },
      {
        id: "compose",
        name: "Compose",
        category: "devops",
      },
    ],
  },
    {
    id: "7",
    title: "Docker Compose for Local Development",
    preview:
      "Using Docker Compose to orchestrate containers for full-stack development.",
    pinned: false,
    updatedAt: "Last week",
    tags: [
      {
        id: "docker",
        name: "Docker",
        category: "devops",
      },
      {
        id: "compose",
        name: "Compose",
        category: "devops",
      },
    ],
  },
  {
    id: "8",
    title: "Docker Compose for Local Development",
    preview:
      "Using Docker Compose to orchestrate containers for full-stack development.",
    pinned: false,
    updatedAt: "Last week",
    tags: [
      {
        id: "docker",
        name: "Docker",
        category: "devops",
      },
      {
        id: "compose",
        name: "Compose",
        category: "devops",
      },
    ],
  },
  {
    id: "9",
    title: "Docker Compose for Local Development",
    preview:
      "Using Docker Compose to orchestrate containers for full-stack development.",
    pinned: false,
    updatedAt: "Last week",
    tags: [
      {
        id: "docker",
        name: "Docker",
        category: "devops",
      },
      {
        id: "compose",
        name: "Compose",
        category: "devops",
      },
    ],
  },
  {
    id: "10",
    title: "Docker Compose for Local Development",
    preview:
      "Using Docker Compose to orchestrate containers for full-stack development.",
    pinned: false,
    updatedAt: "Last week",
    tags: [
      {
        id: "docker",
        name: "Docker",
        category: "devops",
      },
      {
        id: "compose",
        name: "Compose",
        category: "devops",
      },
    ],
  },

];

import {
  Bold,
  Code,
  Heading1,
  Heading2,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Strikethrough,
  LucideIcon,
} from "lucide-react";



export const toolbarItems: ToolbarItem[] = [
  // Headings
  {
    id: "heading-1",
    icon: Heading1,
    label: "Heading 1",
    value: "heading1",
    group: "heading",
  },
  {
    id: "heading-2",
    icon: Heading2,
    label: "Heading 2",
    value: "heading2",
    group: "heading",
  },

  // Text
  {
    id: "bold",
    icon: Bold,
    label: "Bold",
    value: "bold",
    group: "text",
  },
  {
    id: "italic",
    icon: Italic,
    label: "Italic",
    value: "italic",
    group: "text",
  },
  {
    id: "strike",
    icon: Strikethrough,
    label: "Strikethrough",
    value: "strike",
    group: "text",
  },

  // Code
  {
    id: "code",
    icon: Code,
    label: "Inline Code",
    value: "code",
    group: "code",
  },

  // Insert
  {
    id: "link",
    icon: Link2,
    label: "Link",
    value: "link",
    group: "insert",
  },
  {
    id: "quote",
    icon: Quote,
    label: "Quote",
    value: "quote",
    group: "insert",
  },

  // Lists
  {
    id: "bullet-list",
    icon: List,
    label: "Bullet List",
    value: "bulletList",
    group: "list",
  },
  {
    id: "ordered-list",
    icon: ListOrdered,
    label: "Numbered List",
    value: "orderedList",
    group: "list",
  },
];