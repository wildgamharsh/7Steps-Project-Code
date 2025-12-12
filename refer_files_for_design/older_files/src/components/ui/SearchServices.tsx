'use client'

import * as React from "react"
import { Search, MapPin, Calculator, Calendar, CreditCard, Settings, User } from "lucide-react"
import { useRouter } from "next/navigation"

import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
    CommandShortcut,
} from "@/components/ui/command"
import { Button } from "@/components/ui/button"

type ServiceItem = {
    id: string
    name: string
    category: string
    slug: string
}

export function SearchServices() {
    const [open, setOpen] = React.useState(false)
    const router = useRouter()
    // Mock search for now or fetch
    // In a real app we would generic search via API on input change, 
    // but for now let's just show a static button that opens the dialog
    // and maybe load a default list or search client side if list is small.
    // Actually, we can fetch all services at build time or use a Server Action to search.

    React.useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                setOpen((open) => !open)
            }
        }

        document.addEventListener("keydown", down)
        return () => document.removeEventListener("keydown", down)
    }, [])

    return (
        <>
            <Button
                variant="outline"
                className="relative h-9 w-9 p-0 xl:h-10 xl:w-60 xl:justify-start xl:px-3 xl:py-2 text-muted-foreground bg-neutral-50/50 border-neutral-200"
                onClick={() => setOpen(true)}
            >
                <Search className="h-4 w-4 xl:mr-2" />
                <span className="hidden xl:inline-flex">Search services...</span>
                <kbd className="pointer-events-none absolute right-1.5 top-2 hidden h-6 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 xl:flex">
                    <span className="text-xs">⌘</span>K
                </kbd>
            </Button>
            <CommandDialog open={open} onOpenChange={setOpen}>
                <CommandInput placeholder="Type a command or search..." />
                <CommandList>
                    <CommandEmpty>No results found.</CommandEmpty>
                    <CommandGroup heading="Suggestions">
                        <CommandItem onSelect={() => { setOpen(false); router.push('/services') }}>
                            <Calendar className="mr-2 h-4 w-4" />
                            <span>Book Appointment</span>
                        </CommandItem>
                        <CommandItem onSelect={() => { setOpen(false); router.push('/dashboard') }}>
                            <User className="mr-2 h-4 w-4" />
                            <span>My Dashboard</span>
                        </CommandItem>
                    </CommandGroup>
                </CommandList>
            </CommandDialog>
        </>
    )
}
