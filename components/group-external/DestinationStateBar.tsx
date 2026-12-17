"use client";

import React from "react";
import {
  DESTINATION_STATES,
  type DestinationStateId,
} from "./stateConfig";

interface DestinationStateBarProps {
  activeState: DestinationStateId;
  onSelectState: (id: DestinationStateId) => void;
}

export default function DestinationStateBar({
  activeState,
  onSelectState,
}: DestinationStateBarProps) {
  return (
    <div className="w-full bg-white border-b border-[#D5E8E6] shadow-[0_8px_24px_0_rgba(1,34,38,0.05)]">
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-8 py-4 lg:py-0 lg:min-h-[102px] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <span className="font-poppins font-semibold text-[12px] uppercase tracking-[0.16em] text-[#51666A] shrink-0">
          Preview destination state
        </span>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Destination governance states"
        >
          {DESTINATION_STATES.map((state) => {
            const isActive = activeState === state.id;
            return (
              <button
                key={state.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectState(state.id)}
                className={`px-3.5 py-[11px] rounded-[12px] border font-poppins font-semibold text-[14px] leading-none inline-flex items-center gap-2 transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#012226] border-[#012226] text-white"
                    : "bg-white border-[#D5E8E6] text-[#012226] hover:border-[#1E6E73]"
                }`}
              >
                <span
                  className="w-[9px] h-[9px] rounded-full shrink-0"
                  style={{ backgroundColor: state.dotColor }}
                  aria-hidden="true"
                />
                <span>{state.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
