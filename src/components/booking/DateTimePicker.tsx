"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon, Clock } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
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
    const [isCalendarOpen, setIsCalendarOpen] = React.useState(false)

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

            const label = `${displayH}:${displayM} ${period}`
            const valueH = h.toString().padStart(2, '0')
            const value = `${valueH}:${displayM}`

            slots.push({ label, value })
            current += 30
        }
        return slots
    }, [])

    const handleDateSelect = (selectedDate: Date | undefined) => {
        onDateChange(selectedDate)
        setIsCalendarOpen(false)
    }

    return (
        <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-[#43334C]">
                    Select Date
                </label>
                <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                    <PopoverTrigger asChild>
                        <Button
                            variant={"outline"}
                            className={cn(
                                "w-full justify-start text-left font-normal h-12 rounded-xl border-neutral-200 transition-all",
                                "hover:border-[#E83C91] hover:bg-pink-50/50 hover:text-[#E83C91]",
                                "focus:ring-2 focus:ring-[#E83C91]/20 outline-none",
                                date ? "text-[#43334C] font-semibold border-[#E83C91]/50 bg-pink-50/30" : "text-muted-foreground"
                            )}
                        >
                            <CalendarIcon className={cn("mr-2 h-4 w-4", date ? "text-[#E83C91]" : "text-neutral-400")} />
                            {date ? format(date, "PPP") : <span>Pick a preferred date</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 rounded-2xl border-[#E83C91]/20 shadow-2xl z-[200]" align="start">
                        <div className="bg-white p-4 rounded-2xl">
                            <Calendar
                                mode="single"
                                selected={date}
                                onSelect={handleDateSelect}
                                initialFocus
                                disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                                classNames={{
                                    day_selected: "bg-[#E83C91] text-white hover:bg-[#D62C7D] hover:text-white focus:bg-[#E83C91] focus:text-white rounded-full",
                                    day_today: "bg-pink-100 text-[#E83C91] font-bold rounded-full",
                                }}
                            />
                        </div>
                    </PopoverContent>
                </Popover>
            </div>

            <div className="space-y-3">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-[#43334C]">
                    Select Time
                </label>
                <Select value={time} onValueChange={onTimeChange}>
                    <SelectTrigger className={cn(
                        "w-full h-12 rounded-xl border-neutral-200 transition-all",
                        "hover:border-[#E83C91] hover:bg-pink-50/50 hover:text-[#E83C91]",
                        "focus:ring-2 focus:ring-[#E83C91]/20 outline-none",
                        time ? "text-[#43334C] font-semibold border-[#E83C91]/50 bg-pink-50/30" : "text-muted-foreground"
                    )}>
                        <div className="flex items-center">
                            <Clock className={cn("mr-2 h-4 w-4", time ? "text-[#E83C91]" : "text-neutral-400")} />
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
                                className="focus:bg-pink-50 focus:text-[#E83C91] cursor-pointer py-3 pl-4 rounded-lg my-1 mx-1 data-[state=checked]:bg-pink-100 data-[state=checked]:text-[#E83C91] data-[state=checked]:font-semibold"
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
