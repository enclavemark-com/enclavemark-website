import { Suspense } from "react";
import { LoginForm } from "@/components/portal/LoginForm";
import { LogoMark } from "@/components/icons";

export default function PortalLoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex items-center gap-3">
          <LogoMark className="size-11 shrink-0" />
          <div>
            <h1 className="text-xl font-bold">Leads portal</h1>
            <p className="text-sm text-muted">Enclavemark team only</p>
          </div>
        </div>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
