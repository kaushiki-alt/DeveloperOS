'use client'
import {
    Field,
} from "@/components/ui/field"
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "@/components/ui/input-group"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { ChevronDown, LayoutGrid, List, SearchIcon } from "lucide-react"
import { Button } from "../ui/button";
import { useState } from "react";
import { noteFilterOptions, noteSortOptions } from "@/lib/notes";
import { cn } from "@/lib/utils"

// SearchBar component
function SearchBar() {
    return (
        <Field className="w-full md:max-w-lg">
            <InputGroup className='border border-border rounded-md  flex gap-2 items-center'>
                <InputGroupInput id="inline-start-input" className='truncate' placeholder="Search notes..." />
                <InputGroupAddon align="inline-start">
                    <SearchIcon className="size-4 text-muted-foreground" />
                </InputGroupAddon>
            </InputGroup>
        </Field>
    )
}

// Filters and sort component
type ToolbarDropdownProps = {
    items: string[];
    value: string;
    onValueChange?: (value: string) => void;
};

const ToolbarDropdown = ({ items, value, onValueChange }: ToolbarDropdownProps) => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="secondary"
                className="rounded-md py-4 text-sm font-normal"
            > {value}
                <ChevronDown
                    className="size-4 transition-transform duration-200 data-[state=open]:rotate-180" />
            </Button>} />

            <DropdownMenuContent align='end' className="w-48 rounded-xl">
                <DropdownMenuGroup >
                    {items.map((item) => {
                        return (
                            <DropdownMenuItem className="gap-1 py-2 px-3"
                                key={item}
                            >
                                <span className="font-medium">{item}</span>
                            </DropdownMenuItem>
                        );
                    })}
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}


// View toggle component
type NotesViewToggleProps = {
    view: "grid" | "list";
    onViewChange?: (view: "grid" | "list") => void;
};

function ViewToggle({ view, onViewChange }: NotesViewToggleProps) {
    return (
        <div className="flex items-center rounded-lg border border-border bg-card p-1">
            <Button
                variant="ghost"
                size="icon"
                aria-label="Grid view"
                onClick={() => onViewChange?.("grid")}
                className={cn(
                    "h-8 w-8 rounded-md transition-colors",
                    view === "grid"
                        ? "bg-secondary text-primary"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
            >
                <LayoutGrid className="size-4" />
            </Button>

            <Button
                variant="ghost"
                size="icon"
                aria-label="List view"
                onClick={() => onViewChange?.("list")}
                className={cn(
                    "h-8 w-8 rounded-md transition-colors",
                    view === "list"
                        ? "bg-secondary text-primary"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
            >
                <List className="size-4" />
            </Button>
        </div>
    );
}

// Main component
type NotesToolbarProps = {
    search: string;
    onSearchChange: (value: string) => void;
    filter: string;
    onFilterChange: (value: string) => void;
    sort: string;
    onSortChange: (value: string) => void;
    view: "grid" | "list";
    onViewChange: (view: "grid" | "list") => void;
};

const NotesToolbar = ({ view, onViewChange, search, onSearchChange, filter, onFilterChange, sort, onSortChange }: NotesToolbarProps) => {
    return (
        <section className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <SearchBar />
            <div className="flex gap-2 items-center">
                <ToolbarDropdown
                    value={filter}
                    items={noteFilterOptions}
                    onValueChange={onFilterChange}
                />
                <ToolbarDropdown
                    value={sort}
                    items={noteSortOptions}
                    onValueChange={onSortChange}
                />
                <ViewToggle view={view} onViewChange={onViewChange} />
            </div>

        </section>
    )
}

export default NotesToolbar
