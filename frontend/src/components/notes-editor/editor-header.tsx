'use client'
import { Button } from '../ui/button'
import { ChevronLeft, Folder, MoreHorizontal, Pencil } from 'lucide-react'
import { SaveStatus } from "@/types";
import {
  AlertCircle,
  CheckCircle2,
  CircleDot,
  LoaderCircle,
} from "lucide-react";
import { useRouter } from 'next/navigation';

type AutosaveIndicatorProps = {
  status: SaveStatus;
};

type EditorHeaderProps = {
  isEditing: boolean;
  status: SaveStatus;
  onEdit?: () => void;
  onSave?: () => void;
};
const statusConfig = {
  saved: {
    icon: CheckCircle2,
    text: "All changes saved",
    className: "text-emerald-500",
  },
  saving: {
    icon: LoaderCircle,
    text: "Saving...",
    className: "text-primary",
  },
  unsaved: {
    icon: CircleDot,
    text: "Unsaved changes",
    className: "text-amber-500",
  },
  error: {
    icon: AlertCircle,
    text: "Couldn't save",
    className: "text-red-500",
  },
} as const;

const AutosaveIndicator = ({ status }: AutosaveIndicatorProps) => {
  const { icon: Icon, text, className } = statusConfig[status];

  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <Icon
        className={`size-4 ${className} ${status === "saving" ? "animate-spin" : ""
          }`}
      />
      <span>{text}</span>
    </div>
  );
};

const EditorHeader = ({ isEditing, status, onEdit, onSave }: EditorHeaderProps) => {
  const router = useRouter();
  return (
    <section className='flex justify-between items-center pb-4'>
      <Button variant="ghost" onClick={() => router.push('/notes')}>
        <ChevronLeft className='size-4' />
        <span>Back to Notes</span>
      </Button>

      <div className="flex gap-4 items-center">
        <AutosaveIndicator status={status} />
        <Button className="rounded-md" onClick={isEditing ? onSave : onEdit}>
          {isEditing ? (
            <Folder className="size-4" />
          ) : (
            <Pencil className="size-4" />
          )}          <span>{isEditing ? "Save" : "Edit"}</span>
        </Button>

        {isEditing && (
          <Button variant="outline">
            <MoreHorizontal />
          </Button>
        )}
      </div>

    </section>
  )
}

export default EditorHeader
