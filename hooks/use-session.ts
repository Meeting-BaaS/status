"use client"

import { useQuery } from "@tanstack/react-query"
import { getAuthSession } from "@/lib/auth/session"
import type { Session } from "@/lib/auth/types"

/**
 * The visitor's session, checked in the browser only, so the status page never
 * waits for the auth app. Undefined until the check returns.
 */
export function useSession() {
  const { data: session } = useQuery<Session | null>({
    queryKey: ["session"],
    queryFn: getAuthSession,
    staleTime: 0,
    gcTime: 0,
    // Refetch session on window focus, to ensure session is up to date
    refetchOnWindowFocus: true,
    // Only the first mount fetches; there is no need to ask again while the answer is known
    refetchOnMount: false,
    retry: false
  })

  return session
}
