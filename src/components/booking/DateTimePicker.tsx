"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon, Clock } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

interface DateTimePickerProps {
    date: Date | undefined
    time: string | undefined
    onDateChange: (date: Date | undefined) => void
    onTimeChange: (time: string) => void
}

export function DateTimePicker({ date, time, onDateChange, onTimeChange }: DateTimePickerProps) {
    // Generate time slots (10:00 AM to 08:00 PM)
    const timeSlots = React.useMemo(() => {
        const slots = []
        let current = 10 * 60 // 10:00 AM in minutes
        const end = 20 * 60 // 08:00 PM in minutes

        while (current <= end) {
            const h = Math.floor(current / 60)
            const m = current % 60
            const period = h >= 12 ? 'PM' : 'AM'
            const displayH = h > 12 ? h - 12 : h === 0 ? 12 : h
            const displayM = m.toString().padStart(2, '0')

            // Format for display: 10:00 AM
            const label = `${displayH}:${displayM} ${period}`

            // Format for value (24h): 10:00
            const valueH = h.toString().padStart(2, '0')
            const value = `${valueH}:${displayM}`

            slots.push({ label, value })
            current += 30 // 30 min interval
        }
        return slots
    }, [])

    return (
        <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-[#43334C]">
                    Select Date
                </label>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant={"outline"}
                            className={cn(
                                "w-full justify-start text-left font-normal h-12 rounded-xl border-neutral-200 hover:border-[#E83C91]/50 hover:bg-pink-50/30 transition-all",
                                !date && "text-muted-foreground"
                            )}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4 text-[#E83C91]" />
                            {date ? format(date, "PPP") : <span>Pick a preferred date</span>}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-auto p-0 rounded-2xl border-[#E83C91]/20 shadow-xl z-[200]" align="start">
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={onDateChange}
                            initialFocus
                            disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                            className="bg-white p-3 rounded-2xl"
                            classNames={{
                                day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100 rounded-full hover:bg-pink-50 hover:text-[#E83C91]",
                                day_selected: "bg-[#E83C91] text-white hover:bg-[#E83C91] hover:text-white focus:bg-[#E83C91] focus:text-white rounded-full shadow-md",
                                day_today: "bg-pink-100 text-[#43334C] font-semibold rounded-full",
                                head_cell: "text-[#43334C] rounded-md w-9 font-normal text-[0.8rem]",
                            }}
                        />
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <div className="space-y-3">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-[#43334C]">
                    Select Time
                </label>
                <Select value={time} onValueChange={onTimeChange}>
                    <SelectTrigger className="w-full h-12 rounded-xl border-neutral-200 hover:border-[#E83C91]/50 hover:bg-pink-50/30 transition-all">
                        <div className="flex items-center">
                            <Clock className="mr-2 h-4 w-4 text-[#E83C91]" />
                            <SelectValue placeholder="Pick a time slot" />
                        </div>
                    </SelectTrigger>
                    <SelectContent
                        className="z-[200] max-h-[300px] border-[#E83C91]/20 shadow-xl bg-white rounded-xl"
                        position="popper"
                        sideOffset={5}
                    >
                        {timeSlots.map((slot) => (
                            <SelectItem
                                key={slot.value}
                                value={slot.value}
                                className="focus:bg-pink-50 focus:text-[#E83C91] cursor-pointer py-3 pl-4 rounded-lg my-1 mx-1"
                            >
                                {slot.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </div>
    )
}
