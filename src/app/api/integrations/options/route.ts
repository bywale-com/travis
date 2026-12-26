import { NextResponse } from "next/server";
import { jsonRoute } from "@/server/api-error";
import { getIntegrationOptions } from "@/server/create-agent";
import { requireOperator } from "@/server/operator";

/** SCP-011 — typed ModelOption[] + RepoOption[] for I2/I3 pickers. Replaces /api/agents/options. */
export async function GET(req: Request) {
  return jsonRoute(async () => {
    await requireOperator(req);
    const options = await getIntegrationOptions();
    return NextResponse.json(options);
  });
}
