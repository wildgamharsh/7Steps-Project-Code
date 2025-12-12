import { currentUser } from "@clerk/nextjs/server"
import { db } from "@/lib/db"

export async function getOrCreateUser() {
    const user = await currentUser()

    if (!user) {
        return null
    }

    const dbUser = await db.user.findUnique({
        where: { id: user.id }
    })

    // Check if this user is the hardcoded admin
    const adminEmailEnv = process.env.ADMIN_EMAIL
    const userEmail = user.emailAddresses[0].emailAddress

    console.log(`[Auth Debug] User Email: ${userEmail}`)
    console.log(`[Auth Debug] Admin Email Env: ${adminEmailEnv}`)

    const isAdminEmail = adminEmailEnv &&
        userEmail.toLowerCase() === adminEmailEnv.toLowerCase()

    console.log(`[Auth Debug] Is Admin Email Match? ${isAdminEmail}`)

    if (dbUser) {
        // If user exists but is not admin, and should be admin, update them
        if (isAdminEmail && dbUser.role !== 'ADMIN') {
            console.log(`[Auth Debug] Upgrading user ${user.id} to ADMIN`)
            return await db.user.update({
                where: { id: user.id },
                data: { role: 'ADMIN' }
            })
        }
        return dbUser
    }

    // Create new user
    const newUser = await db.user.create({
        data: {
            id: user.id,
            email: user.emailAddresses[0].emailAddress,
            name: `${user.firstName} ${user.lastName}`.trim(),
            role: isAdminEmail ? 'ADMIN' : 'CUSTOMER'
        }
    })

    return newUser
}

export async function isAdmin() {
    const user = await getOrCreateUser()
    return user?.role === 'ADMIN'
}
