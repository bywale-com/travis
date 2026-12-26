import { NextResponse } from "next/server";
import { jsonRoute } from "@/server/api-error";
import { getIntegrationStatus } from "@/server/create-agent";
import { requireOperator } from "@/server/operator";

/** SCP-011 — I1 + I5 data. No client secrets. */
export async function GET(req: Request) {
  return jsonRoute(async () => {
    await requireOperator(req);
    const status = await getIntegrationStatus();
    return NextResponse.json(status);
  });
}
