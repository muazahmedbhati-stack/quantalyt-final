import { NextResponse } from "next/server";
import { getAdminAuthConfigStatus } from "@/lib/admin-auth";
import {
  getPersistenceMode,
  readAdminSettings,
  resolveActiveProviderApiKey,
} from "@/lib/admin-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const settings = await readAdminSettings();
  const auth = getAdminAuthConfigStatus();
  const key = resolveActiveProviderApiKey(settings);

  return NextResponse.json(
    {
      status: "ok",
      timestamp: new Date().toISOString(),
      persistenceMode: getPersistenceMode(),
      adminAuthReady: auth.canAuthenticate,
      popupEnabled: settings.popup.enabled,
      chatbotEnabled: settings.chatbot.enabled,
      aiBackendConfigured: Boolean(key.apiKey),
      aiKeySource: key.source,
      groundedFallbackEnabled: settings.chatbot.allowLocalFallback,
      contactBackendConfigured: Boolean(
        process.env.RESEND_API_KEY?.trim() || process.env.CONTACT_WEBHOOK_URL?.trim()
      ),
    },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
