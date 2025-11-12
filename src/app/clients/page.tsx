"use client";
import ClientCard from "@/components/ClientCard";
import { Search, Filter, Plus, Download } from "lucide-react";
import { useState } from "react";

const clients = Array.from({ length: 9 }).map((_, i) => ({
  id: `c${i + 1}`,
  title: "Andrew Peterson",
  time: "Today 10:30PM",
  person: "Elias Thorne",
  number: "(555) 123–4567",
  email: "elias.thorne@fictionalmail.com",
  city: "Boulder, Colorado",
  pin: "80302",
  bill: "$115.50",
  status: i % 3 === 0 ? ("In Process" as const) : ("New" as const),
}));

export default function ClientsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="container-app container-pad py-8 space-y-8">
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="h1">Clients</h1>
            <p>Manage and view all your client information</p>
          </div>
          <button className="btn-blue">
            <Plus size={16} />
            Add Client
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[280px]">
            <input
              type="text"
              placeholder="Search clients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-search pl-11"
            />
            <Search className="search-icon" size={18} />
          </div>
          <button className="btn-soft whitespace-nowrap">
            <Filter size={16} />
            Filter
          </button>
          <button className="btn-soft whitespace-nowrap">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-4">
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">Total Clients</div>
          <div className="text-2xl font-extrabold text-[#111827]">{clients.length}</div>
        </div>
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">New Clients</div>
          <div className="text-2xl font-extrabold text-green-600">
            {clients.filter((c) => c.status === "New").length}
          </div>
        </div>
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">In Process</div>
          <div className="text-2xl font-extrabold text-orange-600">
            {clients.filter((c) => c.status === "In Process").length}
          </div>
        </div>
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">Active</div>
          <div className="text-2xl font-extrabold text-blue-600">{clients.length}</div>
        </div>
      </div>

      {/* GRID: auto-fit responsive columns */}
      <div className="cards-grid">
        {clients.map((c) => (
          <ClientCard key={c.id} data={c} />
        ))}
      </div>
    </div>
  );
}
