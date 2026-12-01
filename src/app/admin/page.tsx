import { buildPageMetadata } from "@/lib/metadata";
import {
  getAdminAuthConfigStatus,
  isServerComponentAuthenticated,
} from "@/lib/admin-auth";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Admin Command Center | Quantalyt",
  description:
    "Protected Quantalyt operational panel for website opening popup campaigns, AI chatbot gateway settings, API key management, and launch safety checks.",
  path: "/admin",
  noIndex: true,
});

export default async function AdminPage() {
  const [authenticated, authStatus] = await Promise.all([
    isServerComponentAuthenticated(),
    Promise.resolve(getAdminAuthConfigStatus()),
  ]);

  return (
    <AdminDashboardClient
      initialAuthenticated={authenticated}
      authStatus={authStatus}
    />
  );
}
