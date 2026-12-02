import { Suspense } from "react";
import { PortalDashboard } from "@/components/portal/PortalDashboard";

export default function PortalPage() {
  return (
    <Suspense>
      <PortalDashboard />
    </Suspense>
  );
}
