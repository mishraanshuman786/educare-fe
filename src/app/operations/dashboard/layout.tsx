import { OperationsShell } from "@/components/layouts/operations-shell";

export default function ProtectedOperationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <OperationsShell>{children}</OperationsShell>;
}