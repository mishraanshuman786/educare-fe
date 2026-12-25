
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  MapPin,
  Phone,
  BookOpen,
  CalendarDays,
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
  Clock3,
  IndianRupee,
} from "lucide-react";

type LeadStatus = "ACTIVE" | "ON DEMO" | "ON HOLD" | "DECLINED" | "CANCELLED";

type TuitionLead = {
  id: string;
  name: string;
  className: string;
  city: string;
  area: string;
  subjects: string[];
  fee: string;
  feeType: "month" | "hr";
  status: LeadStatus;
  applications: number;
  createdAt: string;
  phone: string;
  gender: string;
  board: string;
  preferredTime: string;
};

const initialLeads: TuitionLead[] = [
  {
    id: "020C26/RBA/1/T/085",
    name: "Anju Joshi",
    className: "Class 10",
    city: "Varanasi",
    area: "Bhelupur",
    subjects: ["Maths", "Science"],
    fee: "3,500",
    feeType: "month",
    status: "ACTIVE",
    applications: 8,
    createdAt: "20 Dec 2026",
    phone: "+91 98765 43210",
    gender: "Female",
    board: "CBSE",
    preferredTime: "Evening",
  },
  {
    id: "020C26/RBA/1/T/092",
    name: "Anju Yadav",
    className: "Class 12",
    city: "Varanasi",
    area: "Lanka",
    subjects: ["Physics", "Chemistry"],
    fee: "3,500",
    feeType: "month",
    status: "ACTIVE",
    applications: 5,
    createdAt: "20 Dec 2026",
    phone: "+91 98765 43211",
    gender: "Female",
    board: "CBSE",
    preferredTime: "Morning",
  },
  {
    id: "020C26/RBA/1/T/004",
    name: "Kajal",
    className: "Class 10",
    city: "Prayagraj",
    area: "Hanuman Ganj",
    subjects: ["Mathematics", "Science"],
    fee: "350",
    feeType: "hr",
    status: "ACTIVE",
    applications: 4,
    createdAt: "19 Dec 2026",
    phone: "+91 98765 43212",
    gender: "Female",
    board: "ICSE",
    preferredTime: "Evening",
  },
  {
    id: "019C26/RBA/1/T/004",
    name: "Md. Arif",
    className: "Class 11",
    city: "Varanasi",
    area: "Nadesar",
    subjects: ["Physics", "Mathematics"],
    fee: "3,000",
    feeType: "month",
    status: "ACTIVE",
    applications: 6,
    createdAt: "18 Dec 2026",
    phone: "+91 98765 43213",
    gender: "Male",
    board: "CBSE",
    preferredTime: "Flexible",
  },
  {
    id: "01DEC26/RBA/1/T/061",
    name: "Dev Tiwari",
    className: "Class 9",
    city: "Prayagraj",
    area: "Civil Lines",
    subjects: ["Physics", "Chemistry"],
    fee: "3,000",
    feeType: "month",
    status: "ACTIVE",
    applications: 3,
    createdAt: "17 Dec 2026",
    phone: "+91 98765 43214",
    gender: "Male",
    board: "CBSE",
    preferredTime: "Morning",
  },
  {
    id: "30NOV26/RBA/1/T/029",
    name: "Vishesh Mishra",
    className: "Class 12",
    city: "New Delhi",
    area: "Rohini",
    subjects: ["Physics", "Maths"],
    fee: "300",
    feeType: "hr",
    status: "ON DEMO",
    applications: 7,
    createdAt: "16 Dec 2026",
    phone: "+91 98765 43215",
    gender: "Male",
    board: "CBSE",
    preferredTime: "Evening",
  },
  {
    id: "30NOV26/RBA/1/T/032",
    name: "Amayra",
    className: "Class 8",
    city: "Varanasi",
    area: "Sigra",
    subjects: ["Maths", "English"],
    fee: "2,800",
    feeType: "month",
    status: "ACTIVE",
    applications: 2,
    createdAt: "15 Dec 2026",
    phone: "+91 98765 43216",
    gender: "Female",
    board: "CBSE",
    preferredTime: "Afternoon",
  },
  {
    id: "30NOV26/RBA/1/T/027",
    name: "Arya Singh",
    className: "Class 5",
    city: "Prayagraj",
    area: "Civil Lines",
    subjects: ["All Subjects"],
    fee: "5,200",
    feeType: "month",
    status: "ACTIVE",
    applications: 9,
    createdAt: "14 Dec 2026",
    phone: "+91 98765 43217",
    gender: "Female",
    board: "CBSE",
    preferredTime: "Evening",
  },
];

const statusStyles: Record<LeadStatus, string> = {
  ACTIVE: "border-[#108960]/50 bg-[#108960]/5 text-[#108960]",
  "ON DEMO": "border-amber-300 bg-amber-50 text-amber-700",
  "ON HOLD": "border-orange-300 bg-orange-50 text-orange-700",
  DECLINED: "border-red-200 bg-red-50 text-red-600",
  CANCELLED: "border-gray-200 bg-gray-100 text-gray-600",
};

function LeadCard({
  lead,
  onStatusChange,
}: {
  lead: TuitionLead;
  onStatusChange: (id: string, status: LeadStatus) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(lead.id);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="rounded-xl border border-[#DCEAE2] bg-white p-4 transition hover:border-[#A9D3BD] hover:shadow-sm sm:p-5">
      {/* Lead ID and status */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <button
          type="button"
          onClick={copyId}
          title="Copy lead ID"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#64776E] hover:text-[#108960]"
        >
          ID: {lead.id}
          <Copy className="h-3.5 w-3.5" />
          {copied && <span className="text-[#108960]">Copied</span>}
        </button>

        <div className="flex flex-col items-end gap-1">
          <select
            value={lead.status}
            onChange={(event) =>
              onStatusChange(lead.id, event.target.value as LeadStatus)
            }
            className={`max-w-[130px] rounded-md border px-2.5 py-1.5 text-[11px] font-bold outline-none ${statusStyles[lead.status]}`}
          >
            {Object.keys(statusStyles).map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <span className="text-[11px] text-[#108960]">
            <Users className="mr-1 inline h-3 w-3" />
            {lead.applications} Applications
          </span>
        </div>
      </div>

      {/* Main lead details */}
      <div className="mt-5 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#108960] text-lg font-bold text-white">
          {lead.name.charAt(0)}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate font-semibold text-[#174735]">
                {lead.name}
              </h3>
              <span className="mt-1 inline-flex rounded-full bg-[#F77C11] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                {lead.className}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1 text-sm font-bold text-[#108960]">
              <IndianRupee className="h-3.5 w-3.5" />
              {lead.fee}/{lead.feeType}
            </div>
          </div>

          <div className="mt-3 space-y-2 text-xs text-[#64776E]">
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#108960]" />
              {lead.area}, {lead.city}
            </p>

            <p className="flex items-center gap-2">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#108960]" />
              {lead.subjects.join(", ")}
            </p>
          </div>
        </div>
      </div>

      {/* Expanded information */}
      {expanded && (
        <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-[#F5FAF7] p-3 text-xs sm:grid-cols-3">
          <div>
            <p className="text-[#91A49A]">Phone</p>
            <p className="mt-1 font-medium text-[#174735]">{lead.phone}</p>
          </div>
          <div>
            <p className="text-[#91A49A]">Gender</p>
            <p className="mt-1 font-medium text-[#174735]">{lead.gender}</p>
          </div>
          <div>
            <p className="text-[#91A49A]">Board</p>
            <p className="mt-1 font-medium text-[#174735]">{lead.board}</p>
          </div>
          <div>
            <p className="text-[#91A49A]">Preferred Time</p>
            <p className="mt-1 font-medium text-[#174735]">{lead.preferredTime}</p>
          </div>
          <div>
            <p className="text-[#91A49A]">Created On</p>
            <p className="mt-1 font-medium text-[#174735]">{lead.createdAt}</p>
          </div>
          <div>
            <p className="text-[#91A49A]">Applications</p>
            <p className="mt-1 font-medium text-[#174735]">{lead.applications}</p>
          </div>
        </div>
      )}

      {/* Card footer */}
      <div className="mt-4 flex items-center justify-between border-t border-[#EEF3EF] pt-3">
        <span className="text-[11px] text-[#91A49A]">
          <CalendarDays className="mr-1 inline h-3.5 w-3.5" />
          {lead.createdAt}
        </span>

        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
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

export default function AllTuitionLeadsPage() {
  const [leads, setLeads] = useState(initialLeads);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All Cities");
  const [status, setStatus] = useState("All Status");
  const [sort, setSort] = useState("Recently Updated");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const filteredLeads = useMemo(() => {
    const result = leads.filter((lead) => {
      const query = search.toLowerCase();

      const matchesSearch =
        !query ||
        lead.name.toLowerCase().includes(query) ||
        lead.id.toLowerCase().includes(query) ||
        lead.phone.includes(query) ||
        lead.subjects.some((subject) =>
          subject.toLowerCase().includes(query),
        );

      const matchesCity = city === "All Cities" || lead.city === city;
      const matchesStatus = status === "All Status" || lead.status === status;

      return matchesSearch && matchesCity && matchesStatus;
    });

    if (sort === "Name: A to Z") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "Highest Applications") {
      result.sort((a, b) => b.applications - a.applications);
    }

    return result;
  }, [leads, search, city, status, sort]);

  const updateStatus = (id: string, newStatus: LeadStatus) => {
    setLeads((previous) =>
      previous.map((lead) =>
        lead.id === id ? { ...lead, status: newStatus } : lead,
      ),
    );
  };

  const resetFilters = () => {
    setSearch("");
    setCity("All Cities");
    setStatus("All Status");
    setSort("Recently Updated");
  };

  const activeCount = leads.filter((lead) => lead.status === "ACTIVE").length;
  const applicationCount = leads.reduce(
    (total, lead) => total + lead.applications,
    0,
  );

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-[#91A49A]">
            <span>Tution Leads</span>
            <span>/</span>
            <span className="font-medium text-[#108960]">All Leads</span>
          </div>

          <h1 className="text-2xl font-bold text-[#174735]">
            All Tuition Leads
          </h1>
          <p className="mt-1 text-sm text-[#64776E]">
            View and manage tuition enquiries across all branches.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-[#108960] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0C7550]"
        >
          <Plus className="h-4 w-4" />
          Add Lead
        </button>
      </div>

      {/* Summary stats */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[#DCEAE2] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#64776E]">Total Leads</p>
            <Users className="h-4 w-4 text-[#108960]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#174735]">248</p>
          <p className="mt-1 text-[11px] text-[#91A49A]">Across all branches</p>
        </div>

        <div className="rounded-xl border border-[#DCEAE2] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#64776E]">Active Leads</p>
            <CheckCircle2 className="h-4 w-4 text-[#108960]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#174735]">{activeCount}</p>
          <p className="mt-1 text-[11px] text-[#91A49A]">Currently active in this sample</p>
        </div>

        <div className="rounded-xl border border-[#DCEAE2] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#64776E]">Applications Received</p>
            <Clock3 className="h-4 w-4 text-[#F77C11]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#174735]">
            {applicationCount}
          </p>
          <p className="mt-1 text-[11px] text-[#91A49A]">For the displayed sample leads</p>
        </div>
      </section>

      {/* Search and filters */}
      <section className="rounded-xl border border-[#DCEAE2] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#91A49A]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search leads by name, ID, mobile number or subject..."
              className="h-11 w-full rounded-lg border border-[#DCEAE2] bg-white pl-10 pr-4 text-sm text-[#174735] outline-none placeholder:text-[#A0AEA6] focus:border-[#108960] focus:ring-2 focus:ring-[#108960]/10"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={city}
              onChange={(event) => setCity(event.target.value)}
              className="h-11 min-w-[135px] flex-1 rounded-lg border border-[#DCEAE2] bg-white px-3 text-sm text-[#174735] outline-none focus:border-[#108960] sm:flex-none"
            >
              <option>All Cities</option>
              <option>Noida</option>
              <option>Delhi</option>
              <option>New Delhi</option>
              <option>Varanasi</option>
              <option>Prayagraj</option>
            </select>

            <button
              type="button"
              onClick={() => setShowFilters((value) => !value)}
              className={`inline-flex h-11 items-center gap-2 rounded-lg border px-3 text-sm font-medium ${
                showFilters
                  ? "border-[#108960]/30 bg-[#108960]/5 text-[#108960]"
                  : "border-[#DCEAE2] text-[#64776E] hover:bg-[#F5FAF7]"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>

            <div className="flex h-11 items-center rounded-lg border border-[#DCEAE2] p-1">
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-label="Grid view"
                className={`rounded-md p-2 ${
                  view === "grid"
                    ? "bg-[#108960] text-white"
                    : "text-[#64776E] hover:bg-[#F5FAF7]"
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setView("list")}
                aria-label="List view"
                className={`rounded-md p-2 ${
                  view === "list"
                    ? "bg-[#108960] text-white"
                    : "text-[#64776E] hover:bg-[#F5FAF7]"
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {showFilters && (
          <div className="mt-4 grid gap-3 border-t border-[#EEF3EF] pt-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="text-xs font-medium text-[#64776E]">
              Lead Status
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#DCEAE2] bg-white px-3 text-sm text-[#174735] outline-none focus:border-[#108960]"
              >
                <option>All Status</option>
                {Object.keys(statusStyles).map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <label className="text-xs font-medium text-[#64776E]">
              Sort By
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#DCEAE2] bg-white px-3 text-sm text-[#174735] outline-none focus:border-[#108960]"
              >
                <option>Recently Updated</option>
                <option>Name: A to Z</option>
                <option>Highest Applications</option>
              </select>
            </label>

            <div className="flex items-end">
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-[#108960] hover:bg-[#108960]/5"
              >
                <X className="h-4 w-4" />
                Reset Filters
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Results */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-[#174735]">All Leads</h2>
            <p className="mt-1 text-xs text-[#91A49A]">
              Showing {filteredLeads.length} of {leads.length} sample leads
            </p>
          </div>

          <span className="text-xs text-[#64776E]">
            {view === "grid" ? "Grid View" : "List View"}
          </span>
        </div>

        {filteredLeads.length > 0 ? (
          <div
            className={
              view === "grid"
                ? "grid gap-4 md:grid-cols-2"
                : "grid grid-cols-1 gap-4"
            }
          >
            {filteredLeads.map((lead) => (
              <LeadCard
                key={lead.id}
                lead={lead}
                onStatusChange={updateStatus}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[#DCEAE2] bg-white py-16 text-center">
            <Search className="mx-auto h-8 w-8 text-[#91A49A]" />
            <h3 className="mt-3 font-semibold text-[#174735]">
              No leads found
            </h3>
            <p className="mt-1 text-sm text-[#91A49A]">
              Try changing your search or filters.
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
