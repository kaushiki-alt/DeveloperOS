'use client'
import type { CommonDataFormat } from '@/types'
import { Button } from '../ui/button';
import { ChevronDown, PlusIcon } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import Link from 'next/link';
import { iconMap } from '@/lib/icons';
import { useRouter } from 'next/navigation';

type QuickActionsProps = {
    actions: CommonDataFormat[];
}

const QuickActions = ({ actions }: QuickActionsProps) => {
    const router = useRouter();
    return (
        <div className="flex w-full md:w-auto">
            <Button
                className="flex-1 rounded-r-none py-4 text-md shadow-lg shadow-primary/10 md:flex-none"
                onClick={() => router.push("/notes/new")} >
                <PlusIcon />
                <span>New Note</span>
            </Button>
            <DropdownMenu>
                <DropdownMenuTrigger render={<Button
                    className="rounded-md rounded-l-none py-4 text-md"
                    size="icon"
                >
                    <ChevronDown
                        className="size-4 transition-transform duration-200 data-[state=open]:rotate-180" />
                </Button>} />

                <DropdownMenuContent align='end' className="w-48 rounded-xl">
                    <DropdownMenuGroup >
                        {actions.map((item) => {
                            const Icon = iconMap[item.icon];
                            return (
                                <DropdownMenuItem className="gap-1 py-2 px-3"
                                    key={item.title}
                                    render={<Link href={item.href} />}
                                >
                                    <Icon className="size-4 text-muted-foreground" />
                                    <span className="font-medium">{item.title}</span>
                                </DropdownMenuItem>
                            );
                        })}
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}

export default QuickActions
