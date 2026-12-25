
"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  KeyRound,
  UserCheck,
  UserX,
  Loader2,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useOperationsUsers, useUpdateOperationsUserStatus } from "../hooks/use-operations-users";

import type { OperationsUser } from "../types/operations-user.types";

import { OperationsUserFormDialog } from "./operations-user-form-dialog";
import { OperationsUserPasswordDialog } from "./operations-user-password-dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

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

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function OperationsUsersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);

  const [selectedUser, setSelectedUser] =
    useState<OperationsUser | null>(null);

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useOperationsUsers({
    page,
    limit: 10,
    search: search.trim(),
  });

  const statusMutation = useUpdateOperationsUserStatus();

  const users = data?.users ?? [];
  const pagination = data?.pagination;

  const openCreateDialog = () => {
    setSelectedUser(null);
    setFormOpen(true);
  };

  const openEditDialog = (user: OperationsUser) => {
    setSelectedUser(user);
    setFormOpen(true);
  };

  const openPasswordDialog = (user: OperationsUser) => {
    setSelectedUser(user);
    setPasswordOpen(true);
  };

  const handleStatusChange = async (user: OperationsUser) => {
    const action = user.isActive ? "deactivate" : "activate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${user.fullName}?`,
    );

    if (!confirmed) return;

    try {
      await statusMutation.mutateAsync({
        id: user.id,
        isActive: !user.isActive,
      });
    } catch (err) {
      window.alert(
        getErrorMessage(err) ||
          `Unable to ${action} employee.`,
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#174735]">
            Operations Users
          </h1>

          <p className="mt-1 text-sm text-[#668174]">
            Manage your Educare operations team and employee accounts.
          </p>
        </div>

        <Button
          onClick={openCreateDialog}
          className="w-full bg-[#108960] text-white hover:bg-[#0D7652] sm:w-auto"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Employee
        </Button>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="border-[#DCEAE2] shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm font-medium text-[#668174]">
                Total Employees
              </p>

              <p className="mt-2 text-2xl font-bold text-[#174735]">
                {pagination?.total ?? (isLoading ? "—" : 0)}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3EE] text-[#108960]">
              <Users className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#DCEAE2] shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm font-medium text-[#668174]">
                Active Employees
              </p>

              <p className="mt-2 text-2xl font-bold text-[#174735]">
                {isLoading
                  ? "—"
                  : users.filter((user) => user.isActive).length}
              </p>

              <p className="mt-1 text-xs text-[#668174]">
                On this page
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0E2] text-[#F77C11]">
              <UserCheck className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Employees table */}
      <Card className="overflow-hidden border-[#DCEAE2] shadow-sm">
        <CardHeader className="gap-4 border-b border-[#DCEAE2] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-lg text-[#174735]">
              Employee Directory
            </CardTitle>

            <CardDescription>
              View and manage all operations employee accounts.
            </CardDescription>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#668174]" />

            <Input
              placeholder="Search employees..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              className="pl-9"
            />
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex min-h-52 items-center justify-center gap-2 text-sm text-[#668174]">
              <Loader2 className="h-5 w-5 animate-spin" />
              Loading employees...
            </div>
          ) : isError ? (
            <div className="flex min-h-52 flex-col items-center justify-center gap-3 px-4 text-center">
              <p className="text-sm text-red-600">
                {getErrorMessage(error) ||
                  "Unable to load operations employees."}
              </p>

              <Button
                variant="outline"
                size="sm"
                onClick={() => refetch()}
              >
                Try Again
              </Button>
            </div>
          ) : users.length === 0 ? (
            <div className="flex min-h-52 flex-col items-center justify-center px-4 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF3EE] text-[#108960]">
                <Users className="h-5 w-5" />
              </div>

              <p className="font-semibold text-[#174735]">
                No employees found
              </p>

              <p className="mt-1 text-sm text-[#668174]">
                {search
                  ? "Try another search term."
                  : "Add your first operations employee to get started."}
              </p>
            </div>
          ) : (
            <>
              <div className="w-full overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-[#F5FAF7] hover:bg-[#F5FAF7]">
                      <TableHead className="min-w-[190px] pl-6">
                        Employee
                      </TableHead>

                      <TableHead className="min-w-[210px]">
                        Contact
                      </TableHead>

                      <TableHead className="min-w-[120px]">
                        Role
                      </TableHead>

                      <TableHead className="min-w-[120px]">
                        Status
                      </TableHead>

                      <TableHead className="min-w-[130px]">
                        Joined
                      </TableHead>

                      <TableHead className="min-w-[180px] pr-6 text-right">
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="pl-6">
                          <div>
                            <p className="font-medium text-[#174735]">
                              {user.fullName}
                            </p>

                            <p className="mt-0.5 text-xs text-[#668174]">
                              {user.id.slice(0, 8).toUpperCase()}
                            </p>
                          </div>
                        </TableCell>

                        <TableCell>
                          <div className="space-y-1">
                            <p className="text-sm text-[#174735]">
                              {user.email || "—"}
                            </p>

                            <p className="text-xs text-[#668174]">
                              {user.mobile}
                            </p>
                          </div>
                        </TableCell>

                        <TableCell>
                          <Badge className="border-0 bg-[#FFF0E2] text-[#C45B00] hover:bg-[#FFF0E2]">
                            Operations
                          </Badge>
                        </TableCell>

                        <TableCell>
                          {user.isActive ? (
                            <Badge className="border-0 bg-[#E7F6EF] text-[#108960] hover:bg-[#E7F6EF]">
                              Active
                            </Badge>
                          ) : (
                            <Badge variant="secondary">
                              Inactive
                            </Badge>
                          )}
                        </TableCell>

                        <TableCell className="text-sm text-[#668174]">
                          {formatDate(user.createdAt)}
                        </TableCell>

                        <TableCell className="pr-6">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              title="Edit employee"
                              onClick={() => openEditDialog(user)}
                              className="h-8 w-8 text-[#527363] hover:bg-[#EAF3EE] hover:text-[#108960]"
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>

                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              title="Change password"
                              onClick={() => openPasswordDialog(user)}
                              className="h-8 w-8 text-[#527363] hover:bg-[#FFF0E2] hover:text-[#F77C11]"
                            >
                              <KeyRound className="h-4 w-4" />
                            </Button>

                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              title={
                                user.isActive
                                  ? "Deactivate employee"
                                  : "Activate employee"
                              }
                              disabled={statusMutation.isPending}
                              onClick={() => handleStatusChange(user)}
                              className={
                                user.isActive
                                  ? "h-8 w-8 text-red-500 hover:bg-red-50 hover:text-red-600"
                                  : "h-8 w-8 text-[#108960] hover:bg-[#EAF3EE]"
                              }
                            >
                              {statusMutation.isPending ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : user.isActive ? (
                                <UserX className="h-4 w-4" />
                              ) : (
                                <UserCheck className="h-4 w-4" />
                              )}
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              <div className="flex flex-col gap-3 border-t border-[#DCEAE2] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <p className="text-xs text-[#668174]">
                  Showing{" "}
                  {pagination
                    ? pagination.total === 0
                      ? 0
                      : (pagination.page - 1) * pagination.limit + 1
                    : 0}
                  {" "}to{" "}
                  {pagination
                    ? Math.min(
                        pagination.page * pagination.limit,
                        pagination.total,
                      )
                    : 0}
                  {" "}of {pagination?.total ?? 0} employees
                </p>

                <div className="flex items-center justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={!pagination || page <= 1}
                    onClick={() => setPage((current) => current - 1)}
                  >
                    <ChevronLeft className="mr-1 h-4 w-4" />
                    Previous
                  </Button>

                  <span className="min-w-16 text-center text-sm text-[#174735]">
                    {pagination?.page ?? page} /{" "}
                    {pagination?.totalPages ?? 1}
                  </span>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={
                      !pagination ||
                      page >= pagination.totalPages
                    }
                    onClick={() => setPage((current) => current + 1)}
                  >
                    Next
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Dialogs */}
      <OperationsUserFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        user={selectedUser}
      />

      <OperationsUserPasswordDialog
        open={passwordOpen}
        onOpenChange={setPasswordOpen}
        user={selectedUser}
      />
    </div>
  );
}
