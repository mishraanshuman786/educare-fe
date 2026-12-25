
"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

import {
  useCreateOperationsUser,
  useUpdateOperationsUser,
} from "../hooks/use-operations-users";

import type {
  OperationsUser,
  CreateOperationsUserInput,
  UpdateOperationsUserInput,
} from "../types/operations-user.types";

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

interface OperationsUserFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user?: OperationsUser | null;
}

function getErrorMessage(error: unknown) {
  if (
    error &&
    typeof error === "object" &&
    "response" in error
  ) {
    const response = (
      error as {
        response?: {
          data?: { message?: string };
        };
      }
    ).response;

    return response?.data?.message;
  }

  return undefined;
}

export function OperationsUserFormDialog({
  open,
  onOpenChange,
  user,
}: OperationsUserFormDialogProps) {
  const isEditing = Boolean(user);

  const createMutation = useCreateOperationsUser();
  const updateMutation = useUpdateOperationsUser();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const isPending =
    createMutation.isPending || updateMutation.isPending;

  useEffect(() => {
    if (open) {
      setFullName(user?.fullName ?? "");
      setEmail(user?.email ?? "");
      setMobile(user?.mobile ?? "");
      setPassword("");
      setError("");
    }
  }, [open, user]);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    setError("");

    try {
      if (user) {
        const data: UpdateOperationsUserInput = {
          fullName: fullName.trim(),
          email: email.trim(),
          mobile: mobile.trim(),
        };

        await updateMutation.mutateAsync({
          id: user.id,
          data,
        });
      } else {
        const data: CreateOperationsUserInput = {
          fullName: fullName.trim(),
          email: email.trim(),
          mobile: mobile.trim(),
          password,
        };

        await createMutation.mutateAsync(data);
      }

      onOpenChange(false);
    } catch (err) {
      setError(
        getErrorMessage(err) ||
          "Unable to save operations employee. Please try again.",
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="text-[#174735]">
            {isEditing
              ? "Edit Operations Employee"
              : "Add Operations Employee"}
          </DialogTitle>

          <DialogDescription>
            {isEditing
              ? "Update the employee's account information."
              : "Create an employee account for the Educare Operations team."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="operations-full-name">
              Full name
            </Label>

            <Input
              id="operations-full-name"
              placeholder="Enter full name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              minLength={2}
              maxLength={150}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="operations-email">
              Email address
            </Label>

            <Input
              id="operations-email"
              type="email"
              placeholder="employee@educare.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="operations-mobile">
              Mobile number
            </Label>

            <Input
              id="operations-mobile"
              type="tel"
              placeholder="Enter mobile number"
              value={mobile}
              onChange={(event) => setMobile(event.target.value)}
              minLength={10}
              maxLength={15}
              required
            />
          </div>

          {!isEditing && (
            <div className="space-y-2">
              <Label htmlFor="operations-password">
                Initial password
              </Label>

              <Input
                id="operations-password"
                type="password"
                placeholder="Enter initial password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                minLength={8}
                autoComplete="new-password"
                required
              />

              <p className="text-xs text-[#668174]">
                Password must contain at least 8 characters.
              </p>
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </div>
          )}

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isPending}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isPending}
              className="bg-[#108960] text-white hover:bg-[#0D7652]"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : isEditing ? (
                "Save Changes"
              ) : (
                "Create Employee"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
