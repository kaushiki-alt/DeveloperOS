'use client'
import { SidebarTrigger } from '../ui/sidebar'
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
} from "@/components/ui/breadcrumb"
import { usePathname } from 'next/navigation'
import { sidebarNavigation } from './AppSidebar'
import { Bell, Moon, SearchIcon, LogOutIcon, SettingsIcon, Sun, User2, User2Icon } from "lucide-react"
import {
    Field,
} from "@/components/ui/field"
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "@/components/ui/input-group"
import { Kbd } from '../ui/kbd'
import { Button } from '../ui/button'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

// SearchBar component
export function SearchBar() {
    return (
        <Field className="w-full max-w-md">
            <InputGroup className='border border-border rounded-md  flex gap-2 items-center'>
                <InputGroupInput id="inline-start-input" className='truncate' placeholder="Search notes, snippets, AI chats..." />
                <InputGroupAddon align="inline-start">
                    <SearchIcon className="size-4 text-muted-foreground" />
                </InputGroupAddon>
                <InputGroupAddon align="inline-end">
                    <Kbd className='hidden md:flex'>Ctrl K</Kbd>
                </InputGroupAddon>
            </InputGroup>
        </Field>
    )
}

// Toggle Component
const ThemeToggle = () => {
    const { resolvedTheme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }
    return (<Button
        variant="outline"
        size="icon"
        className="h-9 w-9 rounded-lg transition-colors"
        onClick={() =>
            setTheme(resolvedTheme === "light" ? "dark" : "light")
        }
    >
        {resolvedTheme === "light" ? (
            <Moon className="size-4 transition-all" />
        ) : (
            <Sun className="size-4 transition-all" />
        )}
    </Button>
    )
}

// Profile Component
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function AvatarDropdown() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg"><Avatar>
                <AvatarImage src={"https://github.com/shadcn.png"} alt="shadcn" />
                <AvatarFallback><User2 /></AvatarFallback>
            </Avatar></Button>} />
            <DropdownMenuContent align="center">
                <DropdownMenuGroup>
                    <DropdownMenuItem>
                        <User2Icon />
                        Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        <SettingsIcon />
                        Settings
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                    <LogOutIcon />
                    Sign Out
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}


// Main component
const AppNavbar = () => {
    const pathname = usePathname();
    const currentPath = sidebarNavigation.flatMap((groups) =>
        groups.items).find((item) => item.href === pathname)


    return (
        <div className="h-16 border-b border-border w-full my-auto grid grid-cols-[auto_1fr_auto] items-center px-4 ">
            <div className="flex gap-2 items-center justify-self-start">
                <SidebarTrigger />

                {/* Breadcrumb section */}
                <Breadcrumb className='truncate hidden md:block'>
                    <BreadcrumbList>

                        <BreadcrumbItem className='font-semibold text-muted-foreground'>
                            <BreadcrumbLink href={currentPath?.href}>
                                {currentPath?.title}
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
            </div>

            {/* SearchBar section */}
            <div className="flex-1 flex justify-center px-8">
                <SearchBar />
            </div>

            {/* Activity Section */}
            <div className=" flex items-center gap-1 md:gap-2 justify-self-end">
                <ThemeToggle />
                <div className="notifications">
                    <Button
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 rounded-lg transition-colors">
                        <Bell className='size-4' />
                        {/* <div className="badge"></div> */}
                    </Button>
                </div>

                <AvatarDropdown />
            </div>
        </div >
    )
}

export default AppNavbar
