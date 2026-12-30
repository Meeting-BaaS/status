import type { Session } from "@/lib/auth/types"
import { getAuthAppUrl } from "@/lib/auth/auth-app-url"

/**
 * Function to get session from auth app.
 * Browser only: the server must not wait for the auth app to show the status.
 * No custom headers, so the cross-origin GET needs no CORS preflight.
 * @returns User's session
 */
export async function getAuthSession(): Promise<Session | null> {
  try {
    const authAppUrl = getAuthAppUrl()

    const response = await fetch(`${authAppUrl}/api/auth/get-session`, {
      credentials: "include"
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch session: ${response.status} ${response.statusText}`)
    }

    const rawSession = await response.json()

    if (!rawSession?.session) {
      return null
    }

    return {
      ...rawSession,
      session: {
        ...rawSession.session,
        userId: Number(rawSession.session.userId)
      },
      user: {
        ...rawSession.user,
        id: Number(rawSession.user.id)
      }
    }
  } catch (error) {
    console.error("Error fetching auth session:", error, {
      authAppUrl: process.env.NEXT_PUBLIC_AUTH_APP_URL
    })
    return null
  }
}
