'use server'

import { createBooking } from "./bookings"

// Wrapper for creating an appointment directly (if used by single booking forms)
export async function createAppointment(data: any) {
    // If the usage implies a single appointment, we wrap it in a booking structure
    // Or we just proxy it to createBooking if arguments match

    // Assuming data structure matches createBooking or needs slight adaptation
    return await createBooking(data)
}
