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
  Plus,
  X,
  XCircle,
  CalendarDays,
  IndianRupee,
  UserCheck,
  Repeat,
} from "lucide-react";

type PaymentStatus =
  | "CANCELLED BY TUTOR"
  | "CANCELLED BY PARENT"
  | "REFUNDED"
  | "ON HOLD";

type CancelledPayment = {
  id: string;
  studentName: string;
  tutorName: string;
  className: string;
  city: string;
  area: string;
  subjects: string[];
  role: "Tutor" | "Parent";
  mode: "Home Tuition" | "Online";
  cycle: "Monthly" | "Hourly";
  amount: string;
  feeType: "month" | "hr";
  status: PaymentStatus;
  phone: string;
  board: string;
  preferredTime: string;
  createdAt: string;
  reason: string;
};

const initialCancelledPayments: CancelledPayment[] = [
  {
    id: "01DEC26/KBA1/T/001-C1",
    studentName: "Dev Tiwari",
    tutorName: "Raghav Mishra",
    className: "Class 8",
    city: "Prayagraj",
    area: "Police Chowki",
    subjects: ["Maths", "Science"],
    role: "Tutor",
    mode: "Home Tuition",
    cycle: "Monthly",
    amount: "3,000",
    feeType: "month",
    status: "CANCELLED BY TUTOR",
    phone: "+91 98765 50001",
    board: "CBSE",
    preferredTime: "Evening",
    createdAt: "01 Dec 2026",
    reason: "Tutor unavailable for December schedule",
  },
  {
    id: "24NOV26/KBA1/T/001-C1",
    studentName: "Shivansh",
    tutorName: "Ananya Verma",
    className: "Class 10",
    city: "Varanasi",
    area: "Sarnath",
    subjects: ["Physics", "Maths"],
    role: "Tutor",
    mode: "Home Tuition",
    cycle: "Monthly",
    amount: "2,500",
    feeType: "month",
    status: "CANCELLED BY TUTOR",
    phone: "+91 98765 50002",
    board: "CBSE",
    preferredTime: "Morning",
    createdAt: "24 Nov 2026",
    reason: "Commute distance exceeded tutor limit",
  },
  {
    id: "01NOV26/KBA1/T/063-C1",
    studentName: "Sameer",
    tutorName: "Manish Patel",
    className: "Class PRE",
    city: "Varanasi",
    area: "Manduadih",
    subjects: ["Phonics", "Basic Maths"],
    role: "Tutor",
    mode: "Online",
    cycle: "Hourly",
    amount: "100",
    feeType: "hr",
    status: "CANCELLED BY TUTOR",
    phone: "+91 98765 50003",
    board: "ICSE",
    preferredTime: "Afternoon",
    createdAt: "01 Nov 2026",
    reason: "Batch slot cancelled before billing cycle",
  },
];

const statusOptions: PaymentStatus[] = [
  "CANCELLED BY TUTOR",
  "CANCELLED BY PARENT",
  "REFUNDED",
  "ON HOLD",
];

function CancelledPaymentCard({
  payment,
  onStatusChange,
}: {
  payment: CancelledPayment;
  onStatusChange: (id: string, status: PaymentStatus) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(payment.id);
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
          <span className="truncate">ID: {payment.id}</span>
          <Copy className="h-3.5 w-3.5 shrink-0" />
          {copied && <span className="shrink-0 text-[#108960]">Copied</span>}
        </button>

        <div className="flex shrink-0 flex-col items-end gap-1">
          <select
            value={payment.status}
            onChange={(event) =>
              onStatusChange(
                payment.id,
                event.target.value as PaymentStatus,
              )
            }
            className="rounded-md border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-[11px] font-bold text-rose-700 outline-none focus:ring-2 focus:ring-rose-500/15"
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <span className="text-[11px] font-medium text-[#64776E]">
            {payment.cycle} • {payment.mode}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#108960] text-lg font-bold text-white">
          {payment.studentName.charAt(0).toUpperCase()}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate font-semibold text-[#174735]">
                {payment.studentName}
              </h3>
              <span className="mt-1 inline-flex rounded-full bg-[#F77C11] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                {payment.className}
              </span>
            </div>

            <p className="flex shrink-0 items-center gap-0.5 text-sm font-bold text-[#108960]">
              <IndianRupee className="h-3.5 w-3.5" />
              {payment.amount}/{payment.feeType}
            </p>
          </div>

          <div className="mt-3 space-y-2 text-xs text-[#64776E]">
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#108960]" />
              {payment.area}, {payment.city}
            </p>

            <p className="flex items-center gap-2">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#108960]" />
              {payment.subjects.join(", ")}
            </p>

            <p className="flex items-center gap-2">
              <UserCheck className="h-3.5 w-3.5 shrink-0 text-[#108960]" />
              Tutor: {payment.tutorName}
            </p>
          </div>
        </div>
      </div>

      {expanded && (
        <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-[#F5FAF7] p-3 text-xs sm:grid-cols-3">
          <div>
            <p className="text-[#91A49A]">Contact Number</p>
            <p className="mt-1 font-medium text-[#174735]">{payment.phone}</p>
          </div>

          <div>
            <p className="text-[#91A49A]">Board</p>
            <p className="mt-1 font-medium text-[#174735]">{payment.board}</p>
          </div>

          <div>
            <p className="text-[#91A49A]">Role</p>
            <p className="mt-1 font-medium text-[#174735]">{payment.role}</p>
          </div>

          <div>
            <p className="text-[#91A49A]">Preferred Time</p>
            <p className="mt-1 font-medium text-[#174735]">
              {payment.preferredTime}
            </p>
          </div>

          <div>
            <p className="text-[#91A49A]">Billing Cycle</p>
            <p className="mt-1 font-medium text-[#174735]">{payment.cycle}</p>
          </div>

          <div>
            <p className="text-[#91A49A]">Cancellation Reason</p>
            <p className="mt-1 font-medium text-[#174735]">{payment.reason}</p>
          </div>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-[#EEF3EF] pt-3">
        <span className="text-[11px] text-[#91A49A]">
          <CalendarDays className="mr-1 inline h-3.5 w-3.5" />
          {payment.createdAt}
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

export default function CancelledPaymentsPage() {
  const [payments, setPayments] = useState(initialCancelledPayments);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("All Roles");
  const [mode, setMode] = useState("All Modes");
  const [city, setCity] = useState("All Cities");
  const [tutor, setTutor] = useState("All Tutors");
  const [cycle, setCycle] = useState("All Cycles");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [sort, setSort] = useState("Recently Updated");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(true);

  const cityOptions = useMemo(
    () => Array.from(new Set(payments.map((item) => item.city))),
    [payments],
  );

  const tutorOptions = useMemo(
    () => Array.from(new Set(payments.map((item) => item.tutorName))),
    [payments],
  );

  const filteredPayments = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = payments.filter((item) => {
      const matchesSearch =
        !query ||
        item.studentName.toLowerCase().includes(query) ||
        item.tutorName.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query) ||
        item.phone.includes(query);

      const matchesRole = role === "All Roles" || item.role === role;
      const matchesMode = mode === "All Modes" || item.mode === mode;
      const matchesCity = city === "All Cities" || item.city === city;
      const matchesTutor =
        tutor === "All Tutors" || item.tutorName === tutor;
      const matchesCycle = cycle === "All Cycles" || item.cycle === cycle;
      const matchesStatus =
        statusFilter === "All Statuses" || item.status === statusFilter;

      return (
        matchesSearch &&
        matchesRole &&
        matchesMode &&
        matchesCity &&
        matchesTutor &&
        matchesCycle &&
        matchesStatus
      );
    });

    if (sort === "Student: A to Z") {
      result.sort((a, b) => a.studentName.localeCompare(b.studentName));
    } else if (sort === "Highest Amount") {
      result.sort((a, b) => {
        const numA = Number(a.amount.replace(/[^\d]/g, "")) || 0;
        const numB = Number(b.amount.replace(/[^\d]/g, "")) || 0;
        return numB - numA;
      });
    }

    return result;
  }, [payments, search, role, mode, city, tutor, cycle, statusFilter, sort]);

  const updateStatus = (id: string, newStatus: PaymentStatus) => {
    setPayments((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item,
      ),
    );
  };

  const clearAllFilters = () => {
    setSearch("");
    setRole("All Roles");
    setMode("All Modes");
    setCity("All Cities");
    setTutor("All Tutors");
    setCycle("All Cycles");
    setStatusFilter("All Statuses");
    setSort("Recently Updated");
  };

  const totalCancelledValue = payments.reduce(
    (sum, item) => sum + (Number(item.amount.replace(/[^\d]/g, "")) || 0),
    0,
  );

  return (
    <div className="space-y-6">
      {/* Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-[#91A49A]">
            <span>Payments</span>
            <span>/</span>
            <span className="font-medium text-[#108960]">Cancelled</span>
          </div>

          <h1 className="text-2xl font-bold text-[#174735]">
            Cancelled Payments
          </h1>

          <p className="mt-1 text-sm text-[#64776E]">
            Track and manage cancelled tuition payment records.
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

      {/* Summary cards */}
      <section className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[#DCEAE2] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#64776E]">Cancelled Records</p>
            <XCircle className="h-4 w-4 text-rose-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#174735]">
            {payments.length}
          </p>
          <p className="mt-1 text-[11px] text-[#91A49A]">
            Cancelled payments in sample records
          </p>
        </div>

        <div className="rounded-xl border border-[#DCEAE2] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#64776E]">Combined Value</p>
            <IndianRupee className="h-4 w-4 text-[#108960]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#174735]">
            ₹{totalCancelledValue.toLocaleString("en-IN")}
          </p>
          <p className="mt-1 text-[11px] text-[#91A49A]">
            Sum of displayed amounts
          </p>
        </div>

        <div className="rounded-xl border border-[#DCEAE2] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#64776E]">Active Cycles</p>
            <Repeat className="h-4 w-4 text-[#F77C11]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#174735]">
            {new Set(payments.map((item) => item.cycle)).size}
          </p>
          <p className="mt-1 text-[11px] text-[#91A49A]">
            Monthly and hourly billing cycles
          </p>
        </div>
      </section>

      {/* Search and multi-facet filters */}
      <section className="rounded-xl border border-[#DCEAE2] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#91A49A]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Student / Tutor / Mobile / ID"
              className="h-11 w-full rounded-lg border border-[#DCEAE2] bg-white pl-10 pr-4 text-sm text-[#174735] outline-none placeholder:text-[#A0AEA6] focus:border-[#108960] focus:ring-2 focus:ring-[#108960]/10"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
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
          <div className="mt-4 space-y-3 border-t border-[#EEF3EF] pt-4">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <label className="flex flex-col gap-1 text-xs font-medium text-[#64776E]">
                Role
                <select
                  value={role}
                  onChange={(event) => setRole(event.target.value)}
                  className="h-10 rounded-lg border border-[#DCEAE2] bg-white px-3 text-sm text-[#174735] outline-none focus:border-[#108960]"
                >
                  <option>All Roles</option>
                  <option>Tutor</option>
                  <option>Parent</option>
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#64776E]">
                Mode
                <select
                  value={mode}
                  onChange={(event) => setMode(event.target.value)}
                  className="h-10 rounded-lg border border-[#DCEAE2] bg-white px-3 text-sm text-[#174735] outline-none focus:border-[#108960]"
                >
                  <option>All Modes</option>
                  <option>Home Tuition</option>
                  <option>Online</option>
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#64776E]">
                City
                <select
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  className="h-10 rounded-lg border border-[#DCEAE2] bg-white px-3 text-sm text-[#174735] outline-none focus:border-[#108960]"
                >
                  <option>All Cities</option>
                  {cityOptions.map((cityName) => (
                    <option key={cityName}>{cityName}</option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#64776E]">
                Confirmed Tutor
                <select
                  value={tutor}
                  onChange={(event) => setTutor(event.target.value)}
                  className="h-10 rounded-lg border border-[#DCEAE2] bg-white px-3 text-sm text-[#174735] outline-none focus:border-[#108960]"
                >
                  <option>All Tutors</option>
                  {tutorOptions.map((tutorName) => (
                    <option key={tutorName}>{tutorName}</option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#64776E]">
                Cycle
                <select
                  value={cycle}
                  onChange={(event) => setCycle(event.target.value)}
                  className="h-10 rounded-lg border border-[#DCEAE2] bg-white px-3 text-sm text-[#174735] outline-none focus:border-[#108960]"
                >
                  <option>All Cycles</option>
                  <option>Monthly</option>
                  <option>Hourly</option>
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#64776E]">
                Status
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                  className="h-10 rounded-lg border border-[#DCEAE2] bg-white px-3 text-sm text-[#174735] outline-none focus:border-[#108960]"
                >
                  <option>All Statuses</option>
                  {statusOptions.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-3">
              <label className="flex min-w-[200px] flex-col gap-1 text-xs font-medium text-[#64776E]">
                Sort By
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="h-10 rounded-lg border border-[#DCEAE2] bg-white px-3 text-sm text-[#174735] outline-none focus:border-[#108960]"
                >
                  <option>Recently Updated</option>
                  <option>Student: A to Z</option>
                  <option>Highest Amount</option>
                </select>
              </label>

              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-[#108960] hover:bg-[#108960]/5"
              >
                <X className="h-4 w-4" />
                Clear All
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Cancelled payment cards */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-[#174735]">Cancelled Payments</h2>
            <p className="mt-1 text-xs text-[#91A49A]">
              Showing {filteredPayments.length} of {payments.length} sample
              records
            </p>
          </div>

          <span className="text-xs text-[#64776E]">{sort}</span>
        </div>

        {filteredPayments.length > 0 ? (
          <div
            className={
              view === "grid"
                ? "grid gap-4 md:grid-cols-2"
                : "grid grid-cols-1 gap-4"
            }
          >
            {filteredPayments.map((payment) => (
              <CancelledPaymentCard
                key={payment.id}
                payment={payment}
                onStatusChange={updateStatus}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[#DCEAE2] bg-white py-16 text-center">
            <Search className="mx-auto h-8 w-8 text-[#91A49A]" />
            <h3 className="mt-3 font-semibold text-[#174735]">
              No cancelled payments found
            </h3>
            <p className="mt-1 text-sm text-[#91A49A]">
              Try changing your search or filter selections.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-4 text-sm font-semibold text-[#108960] hover:underline"
            >
              Clear All
            </button>
          </div>
        )}
      </section>
    </div>
  );
}