import { Dependencies } from "@/components/dependencies"
import { StatusOverview } from "@/components/status-overview"
import { connection } from "next/server"

export default async function StatusPage() {
  // Render per request: a cached page could keep showing "All Systems Operational"
  // (or a one-off "Status Unavailable") to the next visitor.
  await connection()

  return (
    <div className="m-4 md:mx-16 md:my-8">
      <StatusOverview>
        <Dependencies />
      </StatusOverview>
    </div>
  )
}
