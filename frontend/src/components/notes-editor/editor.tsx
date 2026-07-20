'use client'
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react"
import { Button } from "../ui/button"
import { Plus, X } from "lucide-react"
import { NoteTag } from "@/types"
import { cn } from "@/lib/utils"
import { noteTagStyles, toolbarItems } from "@/lib/notes"
import { Toggle } from "../ui/toggle"
import { Tooltip } from "../ui/tooltip"
import { Separator } from "../ui/separator"

type EditorTitleProps = {
    title: string;
    setTitle: Dispatch<SetStateAction<string>>;
    isEditing: boolean;
};

type EditorTagsProps = {
    isEditing: boolean;
    tags: NoteTag[];
    setTags: Dispatch<SetStateAction<NoteTag[]>>;
};

type EditorCanvasProps = {
    isEditing: boolean;
    content: string;
    setContent: Dispatch<SetStateAction<string>>;
};

type EditorProps = {
    isEditing: boolean;

    title: string;
    setTitle: Dispatch<SetStateAction<string>>;

    content: string;
    setContent: Dispatch<SetStateAction<string>>;

    tags: NoteTag[];
    setTags: Dispatch<SetStateAction<NoteTag[]>>;
};

const EditorTitle = ({ isEditing, title, setTitle }: EditorTitleProps) => {

    if (isEditing) {
        return (
            <input
                placeholder="Untitled Note"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-transparent border-none outline-none ring-0 text-3xl font-bold placeholder:text-muted-foreground"
            />
        )
    }
    return (
        <h2 className="text-3xl font-bold">{title}</h2>
    )
}

const EditorTags = ({ isEditing, tags, setTags, }: EditorTagsProps) => {
    const [isAddingTag, setIsAddingTag] = useState(false);
    const [tagInput, setTagInput] = useState("");

    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isAddingTag) {
            inputRef.current?.focus();
        }
    }, [isAddingTag]);

    const handleAddTag = () => {
        const value = tagInput.trim();

        if (!value) {
            setIsAddingTag(false);
            return;
        }

        if (
            tags.some(
                (tag) => tag.name.toLowerCase() === value.toLowerCase()
            )
        ) {
            setTagInput("");
            setIsAddingTag(false);
            return;
        }

        const newTag: NoteTag = {
            id: crypto.randomUUID(),
            name: value,
            category: "frontend",
        };

        setTags((prev) => [...prev, newTag]);
        setTagInput("");
        setIsAddingTag(false);
    };

    const handleDeleteTag = (id: string) => {
        setTags((prev) => prev.filter((tag) => tag.id !== id));
    };

    return (
        <div className="flex flex-wrap items-center gap-2">

            {/* Existing Tags */}
            {tags.map((tag) => {
                const badgeColor = noteTagStyles[tag.category];

                return (
                    <div
                        key={tag.id}
                        className={cn(
                            "flex items-center gap-1 rounded-sm px-2.5 py-1 text-xs font-medium",
                            badgeColor
                        )}
                    >
                        <span>{tag.name}</span>

                        {isEditing && (
                            <button onClick={() => handleDeleteTag(tag.id)}>
                                <X className="size-3" />
                            </button>
                        )}
                    </div>
                );
            })}

            {/* Add Tag */}
            {isEditing &&
                (isAddingTag ? (
                    <input
                        ref={inputRef}
                        value={tagInput}
                        placeholder="Tag name..."
                        onChange={(e) => setTagInput(e.target.value)}
                        onBlur={() => {
                            if (!tagInput.trim()) {
                                setIsAddingTag(false);
                            }
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault();
                                handleAddTag();
                            }

                            if (e.key === "Escape") {
                                setTagInput("");
                                setIsAddingTag(false);
                            }
                        }}
                        className="min-w-36 rounded-md border border-border bg-transparent p-2 text-sm outline-none placeholder:text-muted-foreground"
                    />
                ) : (
                    <Button
                        variant="outline"
                        className="rounded-sm text-xs"
                        onClick={() => setIsAddingTag(true)}
                    >
                        <Plus className="size-3 text-muted-foreground" />
                        <span>Add tag</span>
                    </Button>
                ))}
        </div>
    );
};
const MarkdownEditor = ({ isEditing, content, setContent }: EditorCanvasProps) => {

    return (
        <div className="bg-card border border-border rounded-md p-3 mt-4">
            {isEditing ? (
                <>
                    <div className="flex items-center gap-1 flex-wrap">
                        {toolbarItems.map((item, index) => {
                            const Icon = item.icon;

                            return (<Tooltip key={item.id}>
                                {index > 0 && item.group !== toolbarItems[index - 1].group && <Separator orientation="vertical" />}

                                <Toggle>
                                    <Icon className="size-4" />
                                </Toggle>
                            </Tooltip>
                            );
                        })}
                    </div>

                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Start writing..."
                        className=" mt-6 min-h-screen lg:min-h-75 w-full resize-none bg-transparent p-3 outline-none border-none text-base leading-7 placeholder:text-muted-foreground focus:outline-none" />
                </>
            ) : (
                <article className="lg:min-h-90 min-h-screen w-full whitespace-pre-wrap text-base leading-7 text-muted-foreground">
                    {content || "This note is empty."}
                </article>)}
        </div>
    )
}

// Main Component
const Editor = ({ isEditing, title, setTitle, tags, setTags, content, setContent }: EditorProps) => {
    return (
        <section className="pl-4 flex flex-col gap-3">
            <EditorTitle isEditing={isEditing} title={title} setTitle={setTitle} />
            <EditorTags isEditing={isEditing} tags={tags} setTags={setTags} />
            <MarkdownEditor isEditing={isEditing} content={content} setContent={setContent} />
        </section>
    )
}

export default Editor
// Rempve mock data
// refactor the editor header on isEditor false
