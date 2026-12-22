"use client";

import { useState } from "react";

const tabs = ["Buy", "Rent", "AI ✦"] as const;
type Tab = (typeof tabs)[number];

const propertyTypes = ["Residential", "Commercial"];

export default function SearchPanel() {
  const [activeTab, setActiveTab] = useState<Tab>("Buy");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // visual only: no search backend
  }

  return (
    <div className="mt-10 w-full">
      <div className="flex w-fit overflow-hidden rounded-t-xl bg-black/40 backdrop-blur">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`px-8 py-4 text-lg font-medium md:px-14 ${
              activeTab === tab ? "bg-white text-text" : "text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 rounded-b-xl rounded-tr-xl bg-white p-6 text-text md:flex-row md:items-center"
      >
        <label className="flex flex-col gap-2 md:w-60 md:border-r md:pr-6">
          <span className="font-medium">Type</span>
          <select name="type" className="bg-transparent text-lg outline-offset-4">
            {propertyTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-1 flex-col gap-2">
          <span className="font-medium">Where</span>
          <input
            name="location"
            type="search"
            placeholder="Search by location, project, builder, PIN code"
            className="w-full min-w-0 text-sm outline-offset-4"
          />
        </label>

        <button
          type="submit"
          className="rounded-lg bg-accent px-8 py-4 font-medium text-white"
        >
          Browse Properties
        </button>
      </form>
    </div>
  );
}