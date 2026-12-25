import { OperationsSidebar } from "./operations-sidebar";
import { OperationsHeader } from "./operations-header";


import { OperationsGuard } from "@/features/operations-panel/operations-auth/components/operations-guard";

export function OperationsShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <OperationsGuard>
      <div className="flex min-h-screen bg-[#F5FAF7]">
        <OperationsSidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <OperationsHeader />

          <main className="flex-1 overflow-x-hidden p-4 md:p-8">
            {children}
          </main>
        </div>
      </div>
    </OperationsGuard>
  );
}