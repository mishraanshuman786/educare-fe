
"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

import { useUpdateOperationsUserPassword } from "../hooks/use-operations-users";

import type { OperationsUser } from "../types/operations-user.types";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface OperationsUserPasswordDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: OperationsUser | null;
}

function getErrorMessage(error: unknown) {
  if (
    error &&
    typeof error === "object" &&
    "response" in error
  ) {
    return (
      error as {
        response?: { data?: { message?: string } };
      }
    ).response?.data?.message;
  }

  return undefined;
}

export function OperationsUserPasswordDialog({
  open,
  onOpenChange,
  user,
}: OperationsUserPasswordDialogProps) {
  const mutation = useUpdateOperationsUserPassword();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setPassword("");
      setConfirmPassword("");
      setError("");
    }

    onOpenChange(nextOpen);
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    setError("");

    if (!user) return;

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      await mutation.mutateAsync({
        id: user.id,
        data: { password },
      });

      handleOpenChange(false);
    } catch (err) {
      setError(
        getErrorMessage(err) || "Unable to update password.",
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[440px]">
        <DialogHeader>
          <DialogTitle className="text-[#174735]">
            Change Password
          </DialogTitle>

          <DialogDescription>
            Set a new password for {user?.fullName}.
            Existing refresh-token sessions will be revoked.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="new-operations-password">
              New password
            </Label>

            <Input
              id="new-operations-password"
              type="password"
              placeholder="Enter new password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={8}
              autoComplete="new-password"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm-operations-password">
              Confirm password
            </Label>

            <Input
              id="confirm-operations-password"
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              minLength={8}
              autoComplete="new-password"
              required
            />
          </div>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </div>
          )}

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={mutation.isPending}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={mutation.isPending}
              className="bg-[#108960] text-white hover:bg-[#0D7652]"
            >
              {mutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Password"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
