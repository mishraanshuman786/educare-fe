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
  CheckCircle2,
  CalendarDays,
  IndianRupee,
  UserCheck,
} from "lucide-react";

type ConfirmedLeadStatus = "CONFIRMED" | "ON HOLD" | "ACTIVE" | "CANCELLED";

type BillingPlanFilter = "ALL" | "REGULAR" | "ONE_TIME";

type ConfirmedTuition = {
  id: string;
  name: string;
  className: string;
  city: string;
  area: string;
  subjects: string[];
  fee: string;
  feeType: "month" | "hr";
  billingPlan: Exclude<BillingPlanFilter, "ALL">;
  status: ConfirmedLeadStatus;
  applications: number;
  phone: string;
  board: string;
  gender: string;
  preferredTime: string;
  createdAt: string;
  assignedTutor: string;
};

const initialConfirmedTuitions: ConfirmedTuition[] = [
  {
    id: "27NOV26/KBA1/T/005",
    name: "Aayush",
    className: "Class 6",
    city: "Prayagraj",
    area: "Rajapur",
    subjects: ["Maths", "Science"],
    fee: "2,500",
    feeType: "month",
    billingPlan: "REGULAR",
    status: "CONFIRMED",
    applications: 5,
    phone: "+91 98765 70001",
    board: "CBSE",
    gender: "Male",
    preferredTime: "Evening",
    createdAt: "27 Nov 2026",
    assignedTutor: "Ankit Verma",
  },
  {
    id: "27NOV26/KBA1/T/004",
    name: "Aradhya",
    className: "Class 7",
    city: "Varanasi",
    area: "Cantt Road",
    subjects: ["English", "Maths"],
    fee: "2,200",
    feeType: "month",
    billingPlan: "REGULAR",
    status: "CONFIRMED",
    applications: 3,
    phone: "+91 98765 70002",
    board: "ICSE",
    gender: "Female",
    preferredTime: "Morning",
    createdAt: "27 Nov 2026",
    assignedTutor: "Priya Mishra",
  },
  {
    id: "27NOV26/KBA1/T/006",
    name: "Umaiz",
    className: "Class 10",
    city: "Varanasi",
    area: "Chowk",
    subjects: ["Physics", "Maths"],
    fee: "2,100",
    feeType: "month",
    billingPlan: "ONE_TIME",
    status: "CONFIRMED",
    applications: 4,
    phone: "+91 98765 70003",
    board: "CBSE",
    gender: "Male",
    preferredTime: "Evening",
    createdAt: "27 Nov 2026",
    assignedTutor: "Rohan Singh",
  },
  {
    id: "23NOV26/KBA1/T/002",
    name: "Aranv",
    className: "Class 8",
    city: "Prayagraj",
    area: "Teliyarganj",
    subjects: ["Maths", "Science"],
    fee: "2,800",
    feeType: "month",
    billingPlan: "REGULAR",
    status: "CONFIRMED",
    applications: 2,
    phone: "+91 98765 70004",
    board: "CBSE",
    gender: "Male",
    preferredTime: "Afternoon",
    createdAt: "23 Nov 2026",
    assignedTutor: "Deepak Tiwari",
  },
  {
    id: "19NOV26/KBA1/T/001",
    name: "Abhishek",
    className: "Class 9",
    city: "Varanasi",
    area: "Malviya Crossing",
    subjects: ["Chemistry", "Physics"],
    fee: "2,000",
    feeType: "month",
    billingPlan: "REGULAR",
    status: "CONFIRMED",
    applications: 7,
    phone: "+91 98765 70005",
    board: "CBSE",
    gender: "Male",
    preferredTime: "Evening",
    createdAt: "19 Nov 2026",
    assignedTutor: "Neha Yadav",
  },
  {
    id: "17NOV26/KBA1/T/002",
    name: "Sham",
    className: "Class 7",
    city: "Prayagraj",
    area: "Tagore Town",
    subjects: ["All Subjects"],
    fee: "2,000",
    feeType: "month",
    billingPlan: "ONE_TIME",
    status: "CONFIRMED",
    applications: 4,
    phone: "+91 98765 70006",
    board: "CBSE",
    gender: "Male",
    preferredTime: "Morning",
    createdAt: "17 Nov 2026",
    assignedTutor: "Saurabh Pandey",
  },
  {
    id: "14NOV26/KBA1/T/018",
    name: "Rishika",
    className: "Class 8",
    city: "Varanasi",
    area: "Sigra",
    subjects: ["Maths", "English"],
    fee: "2,000",
    feeType: "month",
    billingPlan: "REGULAR",
    status: "CONFIRMED",
    applications: 3,
    phone: "+91 98765 70007",
    board: "CBSE",
    gender: "Female",
    preferredTime: "Evening",
    createdAt: "14 Nov 2026",
    assignedTutor: "Kavita Sharma",
  },
  {
    id: "13NOV26/KBA1/T/017",
    name: "Atif Khan",
    className: "Class 10",
    city: "Prayagraj",
    area: "Civil Lines",
    subjects: ["Maths", "Science"],
    fee: "2,700",
    feeType: "month",
    billingPlan: "REGULAR",
    status: "CONFIRMED",
    applications: 2,
    phone: "+91 98765 70008",
    board: "ICSE",
    gender: "Male",
    preferredTime: "Evening",
    createdAt: "13 Nov 2026",
    assignedTutor: "Imran Siddiqui",
  },
];

const statusOptions: ConfirmedLeadStatus[] = [
  "CONFIRMED",
  "ON HOLD",
  "ACTIVE",
  "CANCELLED",
];

function ConfirmedTuitionCard({
  tuition,
  onStatusChange,
}: {
  tuition: ConfirmedTuition;
  onStatusChange: (id: string, status: ConfirmedLeadStatus) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(tuition.id);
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
          <span className="truncate">ID: {tuition.id}</span>
          <Copy className="h-3.5 w-3.5 shrink-0" />
          {copied && <span className="shrink-0 text-[#108960]">Copied</span>}
        </button>

        <div className="flex shrink-0 flex-col items-end gap-1">
          <select
            value={tuition.status}
            onChange={(event) =>
              onStatusChange(
                tuition.id,
                event.target.value as ConfirmedLeadStatus,
              )
            }
            className="rounded-md border border-[#108960]/50 bg-[#108960]/5 px-2.5 py-1.5 text-[11px] font-bold text-[#108960] outline-none focus:ring-2 focus:ring-[#108960]/10"
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <span className="text-[11px] font-medium text-[#108960]">
            <Users className="mr-1 inline h-3 w-3" />
            {tuition.applications} Applications
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#108960] text-lg font-bold text-white">
          {tuition.name.charAt(0).toUpperCase()}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate font-semibold text-[#174735]">
                {tuition.name}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-1.5">
                <span className="inline-flex rounded-full bg-[#F77C11] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                  {tuition.className}
                </span>
                <span className="inline-flex rounded-full bg-[#F5FAF7] px-2 py-0.5 text-[10px] font-medium text-[#108960]">
                  {tuition.billingPlan === "REGULAR" ? "Regular" : "One Time"}
                </span>
              </div>
            </div>

            <p className="flex shrink-0 items-center gap-0.5 text-sm font-bold text-[#108960]">
              <IndianRupee className="h-3.5 w-3.5" />
              {tuition.fee}/{tuition.feeType}
            </p>
          </div>

          <div className="mt-3 space-y-2 text-xs text-[#64776E]">
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#108960]" />
              {tuition.area}, {tuition.city}
            </p>

            <p className="flex items-center gap-2">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#108960]" />
              {tuition.subjects.join(", ")}
            </p>

            <p className="flex items-center gap-2">
              <UserCheck className="h-3.5 w-3.5 shrink-0 text-[#108960]" />
              Tutor: {tuition.assignedTutor}
            </p>
          </div>
        </div>
      </div>

      {expanded && (
        <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-[#F5FAF7] p-3 text-xs sm:grid-cols-3">
          <div>
            <p className="text-[#91A49A]">Contact Number</p>
            <p className="mt-1 font-medium text-[#174735]">{tuition.phone}</p>
          </div>

          <div>
            <p className="text-[#91A49A]">Board</p>
            <p className="mt-1 font-medium text-[#174735]">{tuition.board}</p>
          </div>

          <div>
            <p className="text-[#91A49A]">Gender</p>
            <p className="mt-1 font-medium text-[#174735]">{tuition.gender}</p>
          </div>

          <div>
            <p className="text-[#91A49A]">Preferred Time</p>
            <p className="mt-1 font-medium text-[#174735]">
              {tuition.preferredTime}
            </p>
          </div>

          <div>
            <p className="text-[#91A49A]">Billing Plan</p>
            <p className="mt-1 font-medium text-[#174735]">
              {tuition.billingPlan === "REGULAR" ? "Regular" : "One Time"}
            </p>
          </div>

          <div>
            <p className="text-[#91A49A]">Applications</p>
            <p className="mt-1 font-medium text-[#174735]">
              {tuition.applications}
            </p>
          </div>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-[#EEF3EF] pt-3">
        <span className="text-[11px] text-[#91A49A]">
          <CalendarDays className="mr-1 inline h-3.5 w-3.5" />
          {tuition.createdAt}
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

export default function ConfirmedTuitionsPage() {
  const [tuitions, setTuitions] = useState(initialConfirmedTuitions);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All Cities");
  const [plan, setPlan] = useState<BillingPlanFilter>("ALL");
  const [sort, setSort] = useState("Recently Updated");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const cityOptions = useMemo(
    () => Array.from(new Set(tuitions.map((tuition) => tuition.city))),
    [tuitions],
  );

  const filteredTuitions = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = tuitions.filter((tuition) => {
      const matchesSearch =
        !query ||
        tuition.name.toLowerCase().includes(query) ||
        tuition.id.toLowerCase().includes(query) ||
        tuition.phone.includes(query) ||
        tuition.assignedTutor.toLowerCase().includes(query) ||
        tuition.subjects.some((subject) =>
          subject.toLowerCase().includes(query),
        );

      const matchesCity = city === "All Cities" || tuition.city === city;
      const matchesPlan = plan === "ALL" || tuition.billingPlan === plan;

      return matchesSearch && matchesCity && matchesPlan;
    });

    if (sort === "Name: A to Z") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "Highest Applications") {
      result.sort((a, b) => b.applications - a.applications);
    }

    return result;
  }, [tuitions, search, city, plan, sort]);

  const updateStatus = (id: string, newStatus: ConfirmedLeadStatus) => {
    setTuitions((previous) =>
      previous.map((tuition) =>
        tuition.id === id ? { ...tuition, status: newStatus } : tuition,
      ),
    );
  };

  const resetFilters = () => {
    setSearch("");
    setCity("All Cities");
    setPlan("ALL");
    setSort("Recently Updated");
  };

  const totalApplications = tuitions.reduce(
    (total, tuition) => total + tuition.applications,
    0,
  );

  const regularCount = tuitions.filter(
    (tuition) => tuition.billingPlan === "REGULAR",
  ).length;
  const oneTimeCount = tuitions.filter(
    (tuition) => tuition.billingPlan === "ONE_TIME",
  ).length;

  return (
    <div className="space-y-6">
      {/* Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-[#91A49A]">
            <span>Payments</span>
            <span>/</span>
            <span className="font-medium text-[#108960]">Confirmed</span>
          </div>

          <h1 className="text-2xl font-bold text-[#174735]">
            Confirmed Tuitions
          </h1>

          <p className="mt-1 text-sm text-[#64776E]">
            Manage confirmed tuition leads across regular and one-time billing.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-[#108960] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0C7550]"
        >
          <Plus className="h-4 w-4" />
          Add Tuition
        </button>
      </section>

      {/* Summary cards */}
      <section className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[#DCEAE2] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#64776E]">Confirmed Tuitions</p>
            <CheckCircle2 className="h-4 w-4 text-[#108960]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#174735]">
            {tuitions.length}
          </p>
          <p className="mt-1 text-[11px] text-[#91A49A]">
            Confirmed records in sample data
          </p>
        </div>

        <div className="rounded-xl border border-[#DCEAE2] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#64776E]">Applications</p>
            <Users className="h-4 w-4 text-[#108960]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#174735]">
            {totalApplications}
          </p>
          <p className="mt-1 text-[11px] text-[#91A49A]">
            Applications in sample records
          </p>
        </div>

        <div className="rounded-xl border border-[#DCEAE2] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#64776E]">Cities Covered</p>
            <MapPin className="h-4 w-4 text-[#F77C11]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#174735]">
            {cityOptions.length}
          </p>
          <p className="mt-1 text-[11px] text-[#91A49A]">
            Cities in sample records
          </p>
        </div>
      </section>

      {/* Search and toolbar */}
      <section className="rounded-xl border border-[#DCEAE2] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#91A49A]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search leads by name, ID, mobile..."
              className="h-11 w-full rounded-lg border border-[#DCEAE2] bg-white pl-10 pr-4 text-sm text-[#174735] outline-none placeholder:text-[#A0AEA6] focus:border-[#108960] focus:ring-2 focus:ring-[#108960]/10"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="flex flex-col gap-1">
              <span className="text-[10px] font-medium text-[#91A49A]">
                City
              </span>
              <select
                value={city}
                onChange={(event) => setCity(event.target.value)}
                className="h-9 min-w-[135px] rounded-lg border border-[#DCEAE2] bg-white px-3 text-sm text-[#174735] outline-none focus:border-[#108960]"
              >
                <option>All Cities</option>
                {cityOptions.map((cityName) => (
                  <option key={cityName}>{cityName}</option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={() => setShowFilters((previous) => !previous)}
              className={`mt-4 inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium ${
                showFilters
                  ? "border-[#108960]/30 bg-[#108960]/5 text-[#108960]"
                  : "border-[#DCEAE2] text-[#64776E] hover:bg-[#F5FAF7]"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>

            <div className="mt-4 flex h-9 items-center rounded-lg border border-[#DCEAE2] p-1">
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

        {/* Billing plan quick tabs */}
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#EEF3EF] pt-3">
          {(
            [
              { key: "ALL", label: `All (${tuitions.length})` },
              { key: "REGULAR", label: `Regular (${regularCount})` },
              { key: "ONE_TIME", label: `One Time (${oneTimeCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setPlan(tab.key)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                plan === tab.key
                  ? "bg-[#108960] text-white"
                  : "bg-[#F5FAF7] text-[#64776E] hover:text-[#174735]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {showFilters && (
          <div className="mt-4 flex flex-wrap items-end gap-3 border-t border-[#EEF3EF] pt-4">
            <label className="flex min-w-[180px] flex-1 flex-col gap-1 text-xs font-medium text-[#64776E]">
              Sort By
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="h-10 rounded-lg border border-[#DCEAE2] bg-white px-3 text-sm text-[#174735] outline-none focus:border-[#108960]"
              >
                <option>Recently Updated</option>
                <option>Name: A to Z</option>
                <option>Highest Applications</option>
              </select>
            </label>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-[#108960] hover:bg-[#108960]/5"
            >
              <X className="h-4 w-4" />
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* Confirmed tuition cards */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-[#174735]">Confirmed Tuitions</h2>
            <p className="mt-1 text-xs text-[#91A49A]">
              Showing {filteredTuitions.length} of {tuitions.length} sample
              records
            </p>
          </div>

          <span className="text-xs text-[#64776E]">{sort}</span>
        </div>

        {filteredTuitions.length > 0 ? (
          <div
            className={
              view === "grid"
                ? "grid gap-4 md:grid-cols-2"
                : "grid grid-cols-1 gap-4"
            }
          >
            {filteredTuitions.map((tuition) => (
              <ConfirmedTuitionCard
                key={tuition.id}
                tuition={tuition}
                onStatusChange={updateStatus}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[#DCEAE2] bg-white py-16 text-center">
            <Search className="mx-auto h-8 w-8 text-[#91A49A]" />
            <h3 className="mt-3 font-semibold text-[#174735]">
              No confirmed tuitions found
            </h3>
            <p className="mt-1 text-sm text-[#91A49A]">
              Try changing your search, plan tab, or city filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 text-sm font-semibold text-[#108960] hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}