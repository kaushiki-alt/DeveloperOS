'use client'
import { useState } from 'react'
import { Button } from '../ui/button'
import { Bookmark, Copy, ExternalLink, MoreVertical, Pencil, Pin, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu'
import { NoteData } from '@/types'
import { noteTagStyles } from '@/lib/notes'
import { useRouter } from 'next/navigation'

type NotesCardProps = {
    note: NoteData;
    onClick: () => void;
    onDelete: (id: string) => void;
};

const NotesCard = ({ note, onClick, onDelete }: NotesCardProps) => {
    const router = useRouter()
    const { title, preview, tags, updatedAt } = note;
    const [isPinned, setIsPinned] = useState(false)

    return (
        <div className='bg-card border border-border p-4 rounded-md flex flex-col hover:bg-muted hover:translate-x-1 transition-all duration-200' onClick={onClick}>
            <div className="top text-right">
                <Button variant='ghost' size='icon' onClick={(e) => {
                    e.stopPropagation();
                    setIsPinned(!isPinned)
                }}>
                    <Bookmark
                        className={cn(
                            "size-4 transition-colors",
                            isPinned
                                ? "fill-amber-400 text-amber-400"
                                : "text-muted-foreground hover:text-foreground"
                        )}
                    />
                </Button>
                <DropdownMenu>
                    <DropdownMenuTrigger render={<Button variant="ghost" size="icon" onClick={(e) => {
                        e.stopPropagation();
                    }}>
                        <MoreVertical className="size-4" />
                    </Button>}>

                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuItem>
                            <ExternalLink className="mr-2 size-4" />
                            Open
                        </DropdownMenuItem>

                        <DropdownMenuItem onClick={() => router.push(`/notes/${note.id}`)}>
                            <Pencil className="mr-2 size-4" />
                            Rename
                        </DropdownMenuItem>

                        <DropdownMenuItem>
                            <Copy className="mr-2 size-4" />
                            Duplicate
                        </DropdownMenuItem>

                        <DropdownMenuItem>
                            <Pin className="mr-2 size-4" />
                            {isPinned ? "Unpin" : "Pin"}
                        </DropdownMenuItem>

                        <DropdownMenuSeparator />

                        <DropdownMenuItem className="text-red-500 focus:text-red-500" onClick={(e) => {
                            e.stopPropagation();
                            onDelete(note.id);
                        }}>
                            <Trash2 className="mr-2 size-4" />
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
            <div className="middle flex-1">
                <h2 className="card-heading line-clamp-2 text-base font-medium tracking-tight leading-6">
                    {title}
                </h2>
                <p className="card-preview mt-2 line-clamp-2 lg:line-clamp-3 font-light text-muted-foreground text-sm leading-6">
                    {preview}
                </p>
            </div>

            <div className="bottom mt-4 flex flex-col gap-2 items-end">
                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => {
                        const badgeColor = noteTagStyles[tag.category]
                        return <div key={tag.id} className={cn("rounded-md text-xs font-medium px-2.5 py-1 text-center capitalize justify-self-start md:justify-self-center", badgeColor)}>
                            {tag.name}
                        </div>
                    })}
                </div>

                <p className="text-muted-foreground text-xs ">Updated {updatedAt}</p>
            </div>
        </div>
    )
}

export default NotesCard
// TODO: Adjust pagination after deleting the last note on a page.
