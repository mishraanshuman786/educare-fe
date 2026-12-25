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
  XCircle,
  CalendarDays,
  IndianRupee,
} from "lucide-react";

type DeclinedLeadStatus = "DECLINED" | "ON HOLD" | "AVAILABLE" | "CANCELLED";

type DeclinedTuition = {
  id: string;
  name: string;
  className: string;
  city: string;
  area: string;
  subjects: string[];
  fee: string;
  feeType: "month" | "hr";
  status: DeclinedLeadStatus;
  applications: number;
  phone: string;
  board: string;
  gender: string;
  preferredTime: string;
  createdAt: string;
  declineReason: string;
};

const initialDeclinedTuitions: DeclinedTuition[] = [
  {
    id: "23NOV26/KBA1/T/002",
    name: "Vishesh Mishra",
    className: "Class 11",
    city: "Prayagraj",
    area: "New Subhash Bagh",
    subjects: ["Physics", "Maths"],
    fee: "300",
    feeType: "hr",
    status: "DECLINED",
    applications: 1,
    phone: "+91 98765 40001",
    board: "CBSE",
    gender: "Male",
    preferredTime: "Evening",
    createdAt: "23 Nov 2026",
    declineReason: "Guardian declined final demo fee",
  },
  {
    id: "23NOV26/KBA1/T/005",
    name: "Arpita",
    className: "Class 7",
    city: "Varanasi",
    area: "Sigra",
    subjects: ["Maths", "Science"],
    fee: "2,500",
    feeType: "month",
    status: "DECLINED",
    applications: 2,
    phone: "+91 98765 40002",
    board: "CBSE",
    gender: "Female",
    preferredTime: "Evening",
    createdAt: "23 Nov 2026",
    declineReason: "No tutor match accepted in area",
  },
  {
    id: "23NOV26/KBA1/T/006",
    name: "Amit",
    className: "Class 12",
    city: "Varanasi",
    area: "Bhelupur",
    subjects: ["Physics", "Chemistry"],
    fee: "3,000",
    feeType: "month",
    status: "DECLINED",
    applications: 3,
    phone: "+91 98765 40003",
    board: "CBSE",
    gender: "Male",
    preferredTime: "Morning",
    createdAt: "23 Nov 2026",
    declineReason: "Crash course timing mismatch",
  },
  {
    id: "23NOV26/KBA1/T/008",
    name: "Atharv",
    className: "Class 5",
    city: "Prayagraj",
    area: "Civil Lines",
    subjects: ["All Subjects"],
    fee: "2,500",
    feeType: "hr",
    status: "DECLINED",
    applications: 1,
    phone: "+91 98765 40004",
    board: "ICSE",
    gender: "Male",
    preferredTime: "Afternoon",
    createdAt: "23 Nov 2026",
    declineReason: "Parent shifted schedules",
  },
  {
    id: "22NOV26/KBA1/T/003",
    name: "Ananya Shree",
    className: "Class 10",
    city: "Varanasi",
    area: "Nadesar",
    subjects: ["Maths", "English"],
    fee: "200",
    feeType: "hr",
    status: "DECLINED",
    applications: 4,
    phone: "+91 98765 40005",
    board: "CBSE",
    gender: "Female",
    preferredTime: "Evening",
    createdAt: "22 Nov 2026",
    declineReason: "Opted for local coaching center",
  },
  {
    id: "22NOV26/KBA1/T/009",
    name: "Shivansh",
    className: "Class 8",
    city: "Varanasi",
    area: "Mahmoorganj",
    subjects: ["Mathematics", "Science"],
    fee: "2,300",
    feeType: "month",
    status: "DECLINED",
    applications: 2,
    phone: "+91 98765 40006",
    board: "CBSE",
    gender: "Male",
    preferredTime: "Evening",
    createdAt: "22 Nov 2026",
    declineReason: "Demo feedback not confirmed",
  },
  {
    id: "19NOV26/KBA1/T/002",
    name: "Ved Jai",
    className: "Class 9",
    city: "Prayagraj",
    area: "Katras",
    subjects: ["Science", "Social Science"],
    fee: "3,500",
    feeType: "month",
    status: "DECLINED",
    applications: 2,
    phone: "+91 98765 40007",
    board: "CBSE",
    gender: "Male",
    preferredTime: "Weekend",
    createdAt: "19 Nov 2026",
    declineReason: "Budget revision declined",
  },
  {
    id: "14NOV26/KBA1/T/013",
    name: "Abdul",
    className: "Class 10",
    city: "Prayagraj",
    area: "Rathyatra",
    subjects: ["Physics", "Maths"],
    fee: "5,100",
    feeType: "month",
    status: "DECLINED",
    applications: 1,
    phone: "+91 98765 40008",
    board: "CBSE",
    gender: "Male",
    preferredTime: "Flexible",
    createdAt: "14 Nov 2026",
    declineReason: "Duplicate inquiry marked declined",
  },
];

const statusOptions: DeclinedLeadStatus[] = [
  "DECLINED",
  "ON HOLD",
  "AVAILABLE",
  "CANCELLED",
];

function DeclinedTuitionCard({
  tuition,
  onStatusChange,
}: {
  tuition: DeclinedTuition;
  onStatusChange: (id: string, status: DeclinedLeadStatus) => void;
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
                event.target.value as DeclinedLeadStatus,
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

          <span className="text-[11px] font-medium text-[#108960]">
            <Users className="mr-1 inline h-3 w-3" />
            {tuition.applications} Applications
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#108960] text-lg font-bold text-white">
          {tuition.name.charAt(0)}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate font-semibold text-[#174735]">
                {tuition.name}
              </h3>
              <span className="mt-1 inline-flex rounded-full bg-[#F77C11] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                {tuition.className}
              </span>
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
            <p className="text-[#91A49A]">Created Date</p>
            <p className="mt-1 font-medium text-[#174735]">
              {tuition.createdAt}
            </p>
          </div>

          <div>
            <p className="text-[#91A49A]">Decline Reason</p>
            <p className="mt-1 font-medium text-[#174735]">
              {tuition.declineReason}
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

export default function DeclinedTuitionsPage() {
  const [tuitions, setTuitions] = useState(initialDeclinedTuitions);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All Cities");
  const [sort, setSort] = useState("Recently Updated");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const cityOptions = useMemo(
    () => Array.from(new Set(tuitions.map((tuition) => tuition.city))),
    [tuitions],
  );

  const filteredTuitions = useMemo(() => {
    const query = search.toLowerCase();

    const result = tuitions.filter((tuition) => {
      const matchesSearch =
        !query ||
        tuition.name.toLowerCase().includes(query) ||
        tuition.id.toLowerCase().includes(query) ||
        tuition.phone.includes(query) ||
        tuition.subjects.some((subject) =>
          subject.toLowerCase().includes(query),
        );

      const matchesCity = city === "All Cities" || tuition.city === city;

      return matchesSearch && matchesCity;
    });

    if (sort === "Name: A to Z") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "Highest Applications") {
      result.sort((a, b) => b.applications - a.applications);
    }

    return result;
  }, [tuitions, search, city, sort]);

  const updateStatus = (id: string, newStatus: DeclinedLeadStatus) => {
    setTuitions((previous) =>
      previous.map((tuition) =>
        tuition.id === id ? { ...tuition, status: newStatus } : tuition,
      ),
    );
  };

  const resetFilters = () => {
    setSearch("");
    setCity("All Cities");
    setSort("Recently Updated");
  };

  const totalApplications = tuitions.reduce(
    (total, tuition) => total + tuition.applications,
    0,
  );

  return (
    <div className="space-y-6">
      {/* Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-[#91A49A]">
            <span>Tuition Leads</span>
            <span>/</span>
            <span className="font-medium text-[#108960]">Declined</span>
          </div>

          <h1 className="text-2xl font-bold text-[#174735]">
            Declined Tuitions
          </h1>

          <p className="mt-1 text-sm text-[#64776E]">
            Review and manage declined tuition requirements and feedback.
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
            <p className="text-xs text-[#64776E]">Declined Tuitions</p>
            <XCircle className="h-4 w-4 text-rose-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#174735]">
            {tuitions.length}
          </p>
          <p className="mt-1 text-[11px] text-[#91A49A]">
            Declined requirements in sample records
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
              placeholder="Search leads by name, ID, mobile number..."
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

      {/* Declined tuition cards */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-[#174735]">Declined Tuitions</h2>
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
              <DeclinedTuitionCard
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
              No declined tuitions found
            </h3>
            <p className="mt-1 text-sm text-[#91A49A]">
              Try changing your search or city filter.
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