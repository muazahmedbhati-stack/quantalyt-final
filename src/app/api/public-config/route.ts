import { NextResponse } from "next/server";
import { readAdminSettings, toPublicRuntimeConfig } from "@/lib/admin-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const settings = await readAdminSettings();
  const publicConfig = toPublicRuntimeConfig(settings);

  return NextResponse.json(publicConfig, {
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
