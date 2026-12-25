
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Users,
  GraduationCap,
  UserRound,
  MapPin,
  Phone,
  Mail,
  BookOpen,
  CalendarDays,
  ShieldCheck,
  Clock,
  MoreHorizontal,
  Eye,
  Pencil,
  SlidersHorizontal,
  X,
  CheckCircle2,
  CircleAlert,
  Filter,
} from "lucide-react";

type UserRole = "TUTOR" | "STUDENT";

type UserRecord = {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  phone: string;
  city: string;
  area: string;
  gender: string;
  qualification: string;
  experience?: string;
  subjects: string[];
  classes: string[];
  board: string;
  availability: string;
  status: "Active" | "Pending" | "Inactive";
  verification: "Verified" | "Pending" | "Rejected";
  joinedAt: string;
  avatar?: string;
};

const users: UserRecord[] = [
  {
    id: "USR-1024",
    name: "Anjali Sharma",
    role: "TUTOR",
    email: "anjali.sharma@example.com",
    phone: "+91 98765 43210",
    city: "Noida",
    area: "Sector 62",
    gender: "Female",
    qualification: "M.Sc Mathematics",
    experience: "5 Years",
    subjects: ["Mathematics", "Science"],
    classes: ["Class 9", "Class 10", "Class 12"],
    board: "CBSE",
    availability: "Evening",
    status: "Active",
    verification: "Verified",
    joinedAt: "12 Dec 2026",
  },
  {
    id: "USR-1025",
    name: "Rahul Singh",
    role: "TUTOR",
    email: "rahul.singh@example.com",
    phone: "+91 98111 22334",
    city: "Delhi",
    area: "Rohini",
    gender: "Male",
    qualification: "B.Tech Physics",
    experience: "3 Years",
    subjects: ["Physics", "Mathematics"],
    classes: ["Class 11", "Class 12"],
    board: "CBSE",
    availability: "Morning",
    status: "Active",
    verification: "Pending",
    joinedAt: "11 Dec 2026",
  },
  {
    id: "USR-1026",
    name: "Priya Verma",
    role: "STUDENT",
    email: "priya.verma@example.com",
    phone: "+91 98710 22345",
    city: "Ghaziabad",
    area: "Indirapuram",
    gender: "Female",
    qualification: "Class 10",
    subjects: ["Mathematics", "English"],
    classes: ["Class 10"],
    board: "CBSE",
    availability: "Evening",
    status: "Active",
    verification: "Verified",
    joinedAt: "10 Dec 2026",
  },
  {
    id: "USR-1027",
    name: "Amit Kumar",
    role: "TUTOR",
    email: "amit.kumar@example.com",
    phone: "+91 98990 11223",
    city: "Noida",
    area: "Sector 18",
    gender: "Male",
    qualification: "M.A English",
    experience: "7 Years",
    subjects: ["English", "Social Science"],
    classes: ["Class 6", "Class 7", "Class 8"],
    board: "ICSE",
    availability: "Flexible",
    status: "Pending",
    verification: "Pending",
    joinedAt: "09 Dec 2026",
  },
  {
    id: "USR-1028",
    name: "Sneha Gupta",
    role: "STUDENT",
    email: "sneha.gupta@example.com",
    phone: "+91 98100 77889",
    city: "Delhi",
    area: "Dwarka",
    gender: "Female",
    qualification: "Class 12",
    subjects: ["Chemistry", "Physics"],
    classes: ["Class 12"],
    board: "CBSE",
    availability: "Weekend",
    status: "Active",
    verification: "Verified",
    joinedAt: "08 Dec 2026",
  },
];

type TabValue = "ALL" | "TUTOR" | "STUDENT";

const initialFilters = {
  city: "All Cities",
  area: "All Areas",
  gender: "All Genders",
  board: "All Boards",
  status: "All Status",
  qualification: "All Qualifications",
  availability: "All Availability",
};

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="min-w-0">
      <span className="mb-1.5 block text-xs font-medium text-[#64776E]">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 w-full rounded-lg border border-[#DCEAE2] bg-white px-3 text-sm text-[#174735] outline-none transition focus:border-[#108960] focus:ring-2 focus:ring-[#108960]/10"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  description: string;
  icon: typeof Users;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-[#DCEAE2] bg-white p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[#64776E]">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-[#174735]">{value}</h3>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-3 text-xs text-[#91A49A]">{description}</p>
    </div>
  );
}

function UserCard({
  user,
  expanded,
  onToggle,
}: {
  user: UserRecord;
  expanded: boolean;
  onToggle: () => void;
}) {
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <article className="rounded-xl border border-[#DCEAE2] bg-white transition hover:border-[#B8D9C8] hover:shadow-sm">
      <div className="p-5">
        {/* User identity */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#108960]/10 text-sm font-bold text-[#108960]">
              {initials}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold text-[#174735]">
                  {user.name}
                </h3>
                {user.verification === "Verified" && (
                  <CheckCircle2 className="h-4 w-4 text-[#108960]" />
                )}
              </div>

              <p className="mt-1 text-xs text-[#91A49A]">
                ID: {user.id}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    user.role === "TUTOR"
                      ? "bg-purple-50 text-purple-700"
                      : "bg-blue-50 text-blue-700"
                  }`}
                >
                  {user.role === "TUTOR" ? "Tutor" : "Student"}
                </span>

                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    user.status === "Active"
                      ? "bg-[#108960]/10 text-[#108960]"
                      : user.status === "Pending"
                        ? "bg-orange-50 text-orange-700"
                        : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {user.status}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label={`More actions for ${user.name}`}
            className="self-end rounded-lg p-2 text-[#64776E] hover:bg-[#F5FAF7] sm:self-start"
          >
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>

        {/* User details */}
        <div className="mt-5 grid gap-4 border-t border-[#EEF3EF] pt-5 sm:grid-cols-2 xl:grid-cols-4">
          <div className="flex items-start gap-2.5">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#108960]" />
            <div>
              <p className="text-[11px] text-[#91A49A]">Mobile Number</p>
              <p className="mt-1 text-sm font-medium text-[#174735]">
                {user.phone}
              </p>
            </div>
          </div>

          <div className="flex min-w-0 items-start gap-2.5">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#108960]" />
            <div className="min-w-0">
              <p className="text-[11px] text-[#91A49A]">Email Address</p>
              <p className="mt-1 truncate text-sm font-medium text-[#174735]">
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#108960]" />
            <div>
              <p className="text-[11px] text-[#91A49A]">Location</p>
              <p className="mt-1 text-sm font-medium text-[#174735]">
                {user.area}, {user.city}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#108960]" />
            <div>
              <p className="text-[11px] text-[#91A49A]">Subjects</p>
              <p className="mt-1 text-sm font-medium text-[#174735]">
                {user.subjects.join(", ")}
              </p>
            </div>
          </div>
        </div>

        {/* Qualification and subjects */}
        <div className="mt-5 grid gap-4 rounded-lg bg-[#F8FBF9] p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[11px] text-[#91A49A]">Qualification</p>
            <p className="mt-1 text-sm font-medium text-[#174735]">
              {user.qualification}
            </p>
          </div>

          <div>
            <p className="text-[11px] text-[#91A49A]">Classes</p>
            <p className="mt-1 text-sm font-medium text-[#174735]">
              {user.classes.join(", ")}
            </p>
          </div>

          <div>
            <p className="text-[11px] text-[#91A49A]">Board</p>
            <p className="mt-1 text-sm font-medium text-[#174735]">
              {user.board}
            </p>
          </div>

          <div>
            <p className="text-[11px] text-[#91A49A]">Availability</p>
            <p className="mt-1 text-sm font-medium text-[#174735]">
              {user.availability}
            </p>
          </div>
        </div>

        {/* Expanded details */}
        {expanded && (
          <div className="mt-4 grid gap-4 rounded-lg border border-[#DCEAE2] p-4 sm:grid-cols-3">
            <div>
              <p className="text-xs text-[#91A49A]">Gender</p>
              <p className="mt-1 text-sm font-medium text-[#174735]">
                {user.gender}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#91A49A]">Experience</p>
              <p className="mt-1 text-sm font-medium text-[#174735]">
                {user.experience || "Not applicable"}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#91A49A]">Joined Date</p>
              <p className="mt-1 text-sm font-medium text-[#174735]">
                {user.joinedAt}
              </p>
            </div>
          </div>
        )}

        {/* Footer actions */}
        <div className="mt-5 flex flex-col justify-between gap-3 border-t border-[#EEF3EF] pt-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            {user.verification === "Verified" ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#108960]">
                <ShieldCheck className="h-4 w-4" />
                Verified Profile
              </span>
            ) : user.verification === "Pending" ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-orange-600">
                <Clock className="h-4 w-4" />
                Verification Pending
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600">
                <CircleAlert className="h-4 w-4" />
                Verification Rejected
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggle}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCEAE2] px-3 py-2 text-xs font-medium text-[#52665D] transition hover:bg-[#F5FAF7]"
            >
              <Eye className="h-3.5 w-3.5" />
              {expanded ? "Hide Details" : "View Details"}
            </button>

            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCEAE2] px-3 py-2 text-xs font-medium text-[#108960] transition hover:bg-[#108960]/5"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </button>

            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#108960] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#0c7550]"
            >
              Manage
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function UserManagementPage() {
  const [activeTab, setActiveTab] = useState<TabValue>("ALL");
  const [search, setSearch] = useState("");
  const [expandedUser, setExpandedUser] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(true);
  const [showAddModal, setShowAddModal] = useState<UserRole | null>(null);
  const [filters, setFilters] = useState(initialFilters);

  const counts = {
    ALL: users.length,
    TUTOR: users.filter((user) => user.role === "TUTOR").length,
    STUDENT: users.filter((user) => user.role === "STUDENT").length,
  };

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesTab =
        activeTab === "ALL" || user.role === activeTab;

      const searchValue = search.toLowerCase();

      const matchesSearch =
        !searchValue ||
        user.name.toLowerCase().includes(searchValue) ||
        user.email.toLowerCase().includes(searchValue) ||
        user.phone.includes(searchValue) ||
        user.id.toLowerCase().includes(searchValue) ||
        user.subjects.some((subject) =>
          subject.toLowerCase().includes(searchValue),
        );

      const matchesCity =
        filters.city === "All Cities" || user.city === filters.city;

      const matchesArea =
        filters.area === "All Areas" || user.area === filters.area;

      const matchesGender =
        filters.gender === "All Genders" || user.gender === filters.gender;

      const matchesBoard =
        filters.board === "All Boards" || user.board === filters.board;

      const matchesStatus =
        filters.status === "All Status" || user.status === filters.status;

      const matchesQualification =
        filters.qualification === "All Qualifications" ||
        user.qualification.toLowerCase().includes(filters.qualification.toLowerCase());

      const matchesAvailability =
        filters.availability === "All Availability" ||
        user.availability === filters.availability;

      return (
        matchesTab &&
        matchesSearch &&
        matchesCity &&
        matchesArea &&
        matchesGender &&
        matchesBoard &&
        matchesStatus &&
        matchesQualification &&
        matchesAvailability
      );
    });
  }, [activeTab, search, filters]);

  const resetFilters = () => {
    setFilters(initialFilters);
    setSearch("");
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#91A49A]">
            <span>Operations</span>
            <span>/</span>
            <span className="text-[#108960]">User Management</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-[#174735]">
            User Management
          </h1>

          <p className="mt-1 text-sm text-[#64776E]">
            Manage tutors, students, profiles and verification details.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowAddModal("TUTOR")}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#DCEAE2] bg-white px-4 py-2.5 text-sm font-medium text-[#174735] transition hover:bg-[#F5FAF7]"
          >
            <Plus className="h-4 w-4" />
            Add Tutor
          </button>

          <button
            type="button"
            onClick={() => setShowAddModal("STUDENT")}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#108960] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#0c7550]"
          >
            <Plus className="h-4 w-4" />
            Add Student
          </button>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Users"
          value="1,284"
          description="All registered platform users"
          icon={Users}
          color="bg-[#108960]/10 text-[#108960]"
        />
        <StatCard
          title="Total Tutors"
          value="486"
          description="Registered teaching professionals"
          icon={GraduationCap}
          color="bg-purple-50 text-purple-600"
        />
        <StatCard
          title="Total Students"
          value="798"
          description="Registered students"
          icon={UserRound}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Pending Verification"
          value="32"
          description="Profiles awaiting review"
          icon={ShieldCheck}
          color="bg-orange-50 text-[#F77C11]"
        />
      </section>

      {/* Tabs and search */}
      <section className="overflow-hidden rounded-xl border border-[#DCEAE2] bg-white">
        <div className="flex flex-col justify-between gap-4 border-b border-[#DCEAE2] px-4 pt-4 sm:flex-row sm:items-center sm:px-5">
          <div className="flex gap-5 overflow-x-auto">
            {(
              [
                { value: "ALL", label: "All Users" },
                { value: "TUTOR", label: "Tutors" },
                { value: "STUDENT", label: "Students" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveTab(tab.value)}
                className={`relative flex shrink-0 items-center gap-2 pb-4 text-sm font-medium transition ${
                  activeTab === tab.value
                    ? "text-[#108960]"
                    : "text-[#64776E] hover:text-[#174735]"
                }`}
              >
                {tab.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    activeTab === tab.value
                      ? "bg-[#108960]/10 text-[#108960]"
                      : "bg-[#F5FAF7] text-[#64776E]"
                  }`}
                >
                  {counts[tab.value]}
                </span>

                {activeTab === tab.value && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#108960]" />
                )}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 pb-3 sm:flex-row">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#91A49A]" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search name, phone, email..."
                className="h-10 w-full rounded-lg border border-[#DCEAE2] bg-white pl-9 pr-3 text-sm outline-none transition placeholder:text-[#A0AEA6] focus:border-[#108960] sm:w-64"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowFilters((previous) => !previous)}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium transition ${
                showFilters
                  ? "border-[#108960]/30 bg-[#108960]/5 text-[#108960]"
                  : "border-[#DCEAE2] text-[#52665D] hover:bg-[#F5FAF7]"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              <Filter className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="border-b border-[#DCEAE2] bg-[#FBFDFC] p-4 sm:p-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <FilterSelect
                label="City"
                value={filters.city}
                options={["All Cities", "Noida", "Delhi", "Ghaziabad"]}
                onChange={(value) =>
                  setFilters((prev) => ({ ...prev, city: value }))
                }
              />

              <FilterSelect
                label="Area"
                value={filters.area}
                options={[
                  "All Areas",
                  "Sector 62",
                  "Rohini",
                  "Indirapuram",
                  "Sector 18",
                  "Dwarka",
                ]}
                onChange={(value) =>
                  setFilters((prev) => ({ ...prev, area: value }))
                }
              />

              <FilterSelect
                label="Gender"
                value={filters.gender}
                options={["All Genders", "Male", "Female"]}
                onChange={(value) =>
                  setFilters((prev) => ({ ...prev, gender: value }))
                }
              />

              <FilterSelect
                label="Board"
                value={filters.board}
                options={["All Boards", "CBSE", "ICSE"]}
                onChange={(value) =>
                  setFilters((prev) => ({ ...prev, board: value }))
                }
              />

              <FilterSelect
                label="Qualification"
                value={filters.qualification}
                options={[
                  "All Qualifications",
                  "M.Sc",
                  "B.Tech",
                  "M.A",
                  "Class 10",
                  "Class 12",
                ]}
                onChange={(value) =>
                  setFilters((prev) => ({ ...prev, qualification: value }))
                }
              />

              <FilterSelect
                label="Availability"
                value={filters.availability}
                options={[
                  "All Availability",
                  "Morning",
                  "Evening",
                  "Weekend",
                  "Flexible",
                ]}
                onChange={(value) =>
                  setFilters((prev) => ({ ...prev, availability: value }))
                }
              />

              <FilterSelect
                label="Account Status"
                value={filters.status}
                options={["All Status", "Active", "Pending", "Inactive"]}
                onChange={(value) =>
                  setFilters((prev) => ({ ...prev, status: value }))
                }
              />

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-[#108960] transition hover:bg-[#108960]/5"
                >
                  <X className="h-4 w-4" />
                  Reset Filters
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Results header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5">
          <div>
            <h2 className="text-sm font-semibold text-[#174735]">
              User Directory
            </h2>
            <p className="mt-1 text-xs text-[#91A49A]">
              Showing {filteredUsers.length} of {counts[activeTab]} users
            </p>
          </div>

          <span className="text-xs text-[#91A49A]">
            <CalendarDays className="mr-1 inline h-3.5 w-3.5" />
            Updated just now
          </span>
        </div>

        {/* User list */}
        <div className="space-y-4 px-4 pb-5 sm:px-5">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                expanded={expandedUser === user.id}
                onToggle={() =>
                  setExpandedUser((previous) =>
                    previous === user.id ? null : user.id,
                  )
                }
              />
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-[#DCEAE2] py-16 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F5FAF7] text-[#108960]">
                <Search className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold text-[#174735]">
                No users found
              </h3>
              <p className="mt-1 text-sm text-[#91A49A]">
                Try changing your search or filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 text-sm font-semibold text-[#108960] hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Pagination preview */}
        <div className="flex flex-col justify-between gap-3 border-t border-[#DCEAE2] px-4 py-4 sm:flex-row sm:items-center sm:px-5">
          <p className="text-xs text-[#91A49A]">
            Showing {filteredUsers.length} demo records
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled
              className="rounded-lg border border-[#DCEAE2] px-3 py-2 text-xs text-[#91A49A] disabled:opacity-50"
            >
              Previous
            </button>
            <span className="rounded-lg bg-[#108960] px-3 py-2 text-xs font-semibold text-white">
              1
            </span>
            <button
              type="button"
              disabled
              className="rounded-lg border border-[#DCEAE2] px-3 py-2 text-xs text-[#91A49A] disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </section>

      {/* Add user demo modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#174735]">
                  Add {showAddModal === "TUTOR" ? "Tutor" : "Student"}
                </h2>
                <p className="mt-1 text-sm text-[#64776E]">
                  Demo preview only
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(null)}
                className="rounded-lg p-2 text-[#64776E] hover:bg-[#F5FAF7]"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 rounded-lg bg-[#F5FAF7] p-4 text-sm leading-6 text-[#52665D]">
              The {showAddModal === "TUTOR" ? "tutor" : "student"} creation
              form and backend integration will be added in the next phase.
              This button is currently for the UI demonstration.
            </div>

            <button
              type="button"
              onClick={() => setShowAddModal(null)}
              className="mt-5 w-full rounded-lg bg-[#108960] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0c7550]"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
