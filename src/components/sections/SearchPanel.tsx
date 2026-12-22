"use client";

import { useState } from "react";

const tabs = ["Buy", "Rent", "AI ✦"] as const;
type Tab = (typeof tabs)[number];

export default function SearchPanel() {
  const [activeTab, setActiveTab] = useState<Tab>("Buy");

  return (
    <div className="mt-10 w-full max-w-[1012px] lg:mt-24">
      <div className="grid w-full grid-cols-3 overflow-hidden rounded-t-lg bg-black/50 backdrop-blur sm:w-[447px]">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`py-4 text-base md:text-xl ${
              activeTab === tab ? "bg-white/50" : "border-l border-white/10"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <form
        onSubmit={(event) => event.preventDefault()}
        className="flex flex-col gap-5 rounded-b-lg bg-white p-5 text-text sm:rounded-tr-lg lg:flex-row lg:items-center lg:px-7 lg:py-9"
      >
        <label className="flex flex-col gap-2 border-b pb-4 lg:w-60 lg:border-b-0 lg:border-r lg:pb-0 lg:pl-7">
          <span className="text-lg text-slate-500">Type</span>
          <select name="type" className="bg-transparent text-xl font-medium">
            <option>Residential</option>
            <option>Commercial</option>
          </select>
        </label>

        <label className="flex min-w-0 flex-1 flex-col gap-2 lg:border-r lg:px-5">
          <span className="text-lg text-slate-500">Where</span>
          <span className="flex items-center gap-3">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
            <input
              name="location"
              type="search"
              placeholder="Search by location, project, builder, PIN code, or ask AI..."
              className="w-full min-w-0 py-1 text-xs"
            />
            <span aria-hidden="true" className="text-slate-500">✦</span>
          </span>
        </label>

        <button type="submit" className="rounded-lg bg-accent px-9 py-5 text-lg font-medium text-white">
          Browse Properties
        </button>
      </form>
    </div>
  );
}