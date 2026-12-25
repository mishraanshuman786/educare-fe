import { OperationsLoginForm } from "@/features/operations-panel/operations-auth/components/operations-login-form";

export default function OperationsLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5FAF7] px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-[#DCEAE2] bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-[#174735]">
            Operations Panel
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Sign in to manage Educare operations.
          </p>
        </div>

        <OperationsLoginForm />
      </div>
    </main>
  );
}