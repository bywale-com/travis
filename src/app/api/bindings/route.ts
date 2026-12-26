import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { jsonRoute } from "@/server/api-error";
import { db } from "@/server/db/client";
import { ensureSeatBindings } from "@/server/db/ensure-bindings";
import { agentBinding } from "@/server/db/schema";
import { requireOperator } from "@/server/operator";

import { sortRoomSeats } from "@/lib/seats";

/** Room seats by title only — never cursor_agent_id. */
export async function GET(req: Request) {
  return jsonRoute(async () => {
    await requireOperator(req);
    return readSeats();
  });
}

async function readSeats() {
  await ensureSeatBindings();
  const rows = await db
    .select({
      id: agentBinding.id,
      seatKey: agentBinding.seatKey,
      label: agentBinding.label,
    })
    .from(agentBinding)
    .where(eq(agentBinding.active, true));

  const ordered = sortRoomSeats(rows);

  return NextResponse.json({ seats: ordered });
}
