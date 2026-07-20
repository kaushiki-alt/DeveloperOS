'use client'
import { cn } from '@/lib/utils';
import NotesCard from './notes-card'
import { NoteData } from '@/types';
import EmptyState from '../dashboard/empty-state';
import { NotebookPen } from 'lucide-react';
import { useRouter } from 'next/navigation';

type NotesGridProps = {
  notes: NoteData[];
  view: "grid" | "list";
  onDelete: (id: string) => void;
};

const NotesGrid = ({ notes, view, onDelete }: NotesGridProps) => {
  const router = useRouter();
  if (notes.length === 0) {
    return <EmptyState
      icon={NotebookPen}
      type="note"
      title="No notes yet"
      description="Capture ideas, meeting notes, code snippets, or anything you want to remember."
      actionText="Create Note"
      onAction={() => router.push("/notes/new")}
    />
  }
  return (
    <section className="mt-6">
      <div className={cn(
        view === "grid"
          ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4"
          : "flex flex-col gap-3"
      )} >
        {notes.map((note) => {
          return <NotesCard key={note.id} note={note} onClick={() => router.push(`/notes/${note.id}`)} onDelete={onDelete} />
        })}
      </div>

    </section >
  )
}

export default NotesGrid
