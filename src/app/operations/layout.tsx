import { OperationsAuthProvider } from "@/lib/context/operations-auth-provider";

export default function OperationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <OperationsAuthProvider>
      {children}
    </OperationsAuthProvider>
  );
}