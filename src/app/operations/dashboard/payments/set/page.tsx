"use client";

import { useMemo, useState } from "react";
import {
  Search,
  MapPin,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Copy,
  LayoutGrid,
  List,
  SlidersHorizontal,
  Users,
  Plus,
  X,
  CreditCard,
  CalendarDays,
  IndianRupee,
  CheckCircle2,
  UserCheck,
} from "lucide-react";

type PaymentSetupStatus = "PENDING SETUP" | "CONFIRMED" | "ON HOLD";

type ConfirmedTuitionForPayment = {
  id: string;
  studentName: string;
  tutorName: string;
  className: string;
  city: string;
  area: string;
  subjects: string[];
  fee: string;
  feeType: "month" | "hr";
  applications: number;
  status: PaymentSetupStatus;
  phone: string;
  board: string;
  preferredTime: string;
  confirmedAt: string;
};

const initialConfirmedTuitions: ConfirmedTuitionForPayment[] = [];

const statusOptions: PaymentSetupStatus[] = [
  "PENDING SETUP",
  "CONFIRMED",
  "ON HOLD",
];

function SetPaymentCard({
  item,
  onStatusChange,
  onOpenModal,
}: {
  item: ConfirmedTuitionForPayment;
  onStatusChange: (id: string, status: PaymentSetupStatus) => void;
  onOpenModal: (item: ConfirmedTuitionForPayment) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(item.id);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="rounded-xl border border-[#DCEAE2] bg-white p-4 transition hover:border-[#A9D3BD] hover:shadow-sm sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={copyId}
          className="flex min-w-0 items-center gap-1.5 text-left text-xs font-medium text-[#64776E] hover:text-[#108960]"
        >
          <span className="truncate">ID: {item.id}</span>
          <Copy className="h-3.5 w-3.5 shrink-0" />
          {copied && <span className="shrink-0 text-[#108960]">Copied</span>}
        </button>

        <div className="flex shrink-0 items-center gap-2">
          <select
            value={item.status}
            onChange={(event) =>
              onStatusChange(item.id, event.target.value as PaymentSetupStatus)
            }
            className="rounded-md border border-[#108960]/50 bg-[#108960]/5 px-2.5 py-1.5 text-[11px] font-bold text-[#108960] outline-none focus:ring-2 focus:ring-[#108960]/10"
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => onOpenModal(item)}
            className="inline-flex items-center gap-1 rounded-md bg-[#108960] px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#0C7550]"
          >
            <Plus className="h-3 w-3" />
            Add
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#108960] text-lg font-bold text-white">
          {item.studentName.charAt(0).toUpperCase()}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate font-semibold text-[#174735]">
                {item.studentName}
              </h3>
              <span className="mt-1 inline-flex rounded-full bg-[#F77C11] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                {item.className}
              </span>
            </div>

            <p className="flex shrink-0 items-center gap-0.5 text-sm font-bold text-[#108960]">
              <IndianRupee className="h-3.5 w-3.5" />
              {item.fee}/{item.feeType}
            </p>
          </div>

          <div className="mt-3 space-y-2 text-xs text-[#64776E]">
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#108960]" />
              {item.area}, {item.city}
            </p>

            <p className="flex items-center gap-2">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#108960]" />
              {item.subjects.join(", ")}
            </p>

            <p className="flex items-center gap-2">
              <UserCheck className="h-3.5 w-3.5 shrink-0 text-[#108960]" />
              Tutor: {item.tutorName}
            </p>
          </div>
        </div>
      </div>

      {expanded && (
        <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-[#F5FAF7] p-3 text-xs sm:grid-cols-3">
          <div>
            <p className="text-[#91A49A]">Contact Number</p>
            <p className="mt-1 font-medium text-[#174735]">{item.phone}</p>
          </div>
          <div>
            <p className="text-[#91A49A]">Board</p>
            <p className="mt-1 font-medium text-[#174735]">{item.board}</p>
          </div>
          <div>
            <p className="text-[#91A49A]">Preferred Time</p>
            <p className="mt-1 font-medium text-[#174735]">
              {item.preferredTime}
            </p>
          </div>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-[#EEF3EF] pt-3">
        <span className="text-[11px] text-[#91A49A]">
          <CalendarDays className="mr-1 inline h-3.5 w-3.5" />
          {item.confirmedAt}
        </span>

        <button
          type="button"
          onClick={() => setExpanded((previous) => !previous)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#108960] hover:text-[#0C7550]"
        >
          {expanded ? "View Less" : "View More"}
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </article>
  );
}

export default function SetPaymentPage() {
  const [tuitions, setTuitions] = useState<ConfirmedTuitionForPayment[]>(
    initialConfirmedTuitions,
  );
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedItem, setSelectedItem] =
    useState<ConfirmedTuitionForPayment | null>(null);

  const filteredTuitions = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return tuitions;
    return tuitions.filter(
      (item) =>
        item.studentName.toLowerCase().includes(query) ||
        item.tutorName.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query) ||
        item.phone.includes(query),
    );
  }, [tuitions, search]);

  const updateStatus = (id: string, newStatus: PaymentSetupStatus) => {
    setTuitions((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item,
      ),
    );
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-[#91A49A]">
            <span>Payments</span>
            <span>/</span>
            <span className="font-medium text-[#108960]">Set Payment</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-bold text-[#174735]">Set Payment</h1>
            <span className="rounded-full bg-[#F77C11] px-2.5 py-0.5 text-xs font-semibold text-white">
              {tuitions.length}
            </span>
          </div>

          <p className="mt-1 text-sm text-[#64776E]">
            View confirmed tuition leads that don&apos;t yet have a payment
            record. Use &ldquo;Add&rdquo; on a card to set up payment.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-[#108960] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0C7550]"
        >
          <Plus className="h-4 w-4" />
          Add Payment
        </button>
      </section>

      {/* Summary strip */}
      <section className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[#DCEAE2] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#64776E]">Awaiting Setup</p>
            <CreditCard className="h-4 w-4 text-[#F77C11]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#174735]">
            {tuitions.length}
          </p>
          <p className="mt-1 text-[11px] text-[#91A49A]">
            Confirmed leads without payment record
          </p>
        </div>

        <div className="rounded-xl border border-[#DCEAE2] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#64776E]">Confirmed Leads</p>
            <CheckCircle2 className="h-4 w-4 text-[#108960]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#174735]">0</p>
          <p className="mt-1 text-[11px] text-[#91A49A]">
            Ready for billing configuration
          </p>
        </div>

        <div className="rounded-xl border border-[#DCEAE2] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#64776E]">Active Applications</p>
            <Users className="h-4 w-4 text-[#108960]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#174735]">
            {tuitions.reduce((sum, item) => sum + item.applications, 0)}
          </p>
          <p className="mt-1 text-[11px] text-[#91A49A]">
            Across pending payment records
          </p>
        </div>
      </section>

      {/* Search and toolbar */}
      <section className="rounded-xl border border-[#DCEAE2] bg-white p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#174735]">
            <Users className="h-4 w-4 text-[#108960]" />
            <span>Tuitions {filteredTuitions.length}</span>
          </div>

          <span className="inline-flex items-center rounded-full border border-[#108960]/30 bg-[#108960]/10 px-3 py-1 text-xs font-semibold text-[#108960]">
            Confirmed ({tuitions.length})
          </span>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#91A49A]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search tuitions by name, ID, course..."
              className="h-11 w-full rounded-lg border border-[#DCEAE2] bg-white pl-10 pr-4 text-sm text-[#174735] outline-none placeholder:text-[#A0AEA6] focus:border-[#108960] focus:ring-2 focus:ring-[#108960]/10"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFilters((previous) => !previous)}
              className={`inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium ${
                showFilters
                  ? "border-[#108960]/30 bg-[#108960]/5 text-[#108960]"
                  : "border-[#DCEAE2] text-[#64776E] hover:bg-[#F5FAF7]"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>

            <div className="flex h-9 items-center rounded-lg border border-[#DCEAE2] p-1">
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-label="Grid view"
                className={`rounded-md p-1.5 ${
                  view === "grid"
                    ? "bg-[#F77C11] text-white"
                    : "text-[#64776E] hover:bg-[#F5FAF7]"
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setView("list")}
                aria-label="List view"
                className={`rounded-md p-1.5 ${
                  view === "list"
                    ? "bg-[#F77C11] text-white"
                    : "text-[#64776E] hover:bg-[#F5FAF7]"
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {showFilters && (
          <div className="mt-4 flex items-center justify-between border-t border-[#EEF3EF] pt-3 text-xs text-[#64776E]">
            <span>Showing confirmed leads pending payment setup.</span>
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="inline-flex items-center gap-1 font-medium text-[#108960] hover:underline"
              >
                <X className="h-3.5 w-3.5" />
                Clear search
              </button>
            )}
          </div>
        )}
      </section>

      {/* Empty state or cards */}
      <section>
        {filteredTuitions.length > 0 ? (
          <div
            className={
              view === "grid"
                ? "grid gap-4 md:grid-cols-2"
                : "grid grid-cols-1 gap-4"
            }
          >
            {filteredTuitions.map((item) => (
              <SetPaymentCard
                key={item.id}
                item={item}
                onStatusChange={updateStatus}
                onOpenModal={setSelectedItem}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[#DCEAE2] bg-white py-16 text-center">
            <CreditCard className="mx-auto h-8 w-8 text-[#91A49A]" />
            <h3 className="mt-3 font-semibold text-[#174735]">
              No confirmed tuitions!
            </h3>
            <p className="mt-1 text-sm text-[#91A49A]">
              No active confirmed tuition leads found.
            </p>
          </div>
        )}
      </section>

      {/* Optional Setup Payment Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-xl border border-[#DCEAE2] bg-white p-5 shadow-lg">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-[#174735]">
                Setup Payment — {selectedItem.studentName}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-md p-1 text-[#64776E] hover:bg-[#F5FAF7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-xs text-[#64776E]">
              Lead ID: <span className="font-medium">{selectedItem.id}</span>
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-lg border border-[#DCEAE2] px-3 py-1.5 text-xs font-medium text-[#64776E]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}