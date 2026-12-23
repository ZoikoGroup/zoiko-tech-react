"use client";

import React from "react";
import {
  DESTINATION_STATES,
  type DestinationStateId,
} from "./stateConfig";

interface LifecycleSectionProps {
  activeState: DestinationStateId;
  onSelectState: (id: DestinationStateId) => void;
}

export default function LifecycleSection({
  activeState,
  onSelectState,
}: LifecycleSectionProps) {
  return (
    <section className="w-full py-[50px]">
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-8 flex flex-col gap-[7px]">
        <span className="font-poppins font-semibold text-[12px] uppercase tracking-[0.22em] text-[#1E6E73]">
          Lifecycle
        </span>

        <h2 className="font-plus-jakarta font-bold text-[32px] sm:text-[40px] leading-[1.12] tracking-[-0.02em] text-[#012226]">
          What each state shows
        </h2>

        <p className="pt-[2px] font-poppins font-normal text-[15px] sm:text-[16px] leading-[1.65] text-[#51666A] max-w-[680px]">
          The link is public only in an authorized state. Everything else fails
          closed.
        </p>

        {/* Responsive Table */}
        <div className="mt-4 bg-white rounded-[18px] border border-[#D5E8E6] overflow-x-auto">
          <table className="w-full min-w-[760px] text-left border-collapse">
            <thead>
              <tr className="bg-[#F5FAF9] border-b border-[#D5E8E6]">
                <th className="w-[189px] px-[18px] py-4 font-poppins font-semibold text-[11.5px] uppercase tracking-[0.12em] text-[#51666A] align-top">
                  State
                </th>
                <th className="px-[18px] py-4 font-poppins font-semibold text-[11.5px] uppercase tracking-[0.12em] text-[#51666A] align-top">
                  Meaning
                </th>
                <th className="w-[105px] px-[18px] py-4 font-poppins font-semibold text-[11.5px] uppercase tracking-[0.12em] text-[#51666A] align-top">
                  Live link?
                </th>
                <th className="w-[274px] px-[18px] py-4 font-poppins font-semibold text-[11.5px] uppercase tracking-[0.12em] text-[#51666A] align-top">
                  Menu &amp; footer show
                </th>
              </tr>
            </thead>
            <tbody>
              {DESTINATION_STATES.map((state) => {
                const isSelected = activeState === state.id;
                return (
                  <tr
                    key={state.id}
                    onClick={() => onSelectState(state.id)}
                    className={`border-b border-[#D5E8E6] last:border-b-0 cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-[#F7FCFB] shadow-[inset_4px_0_0_0_#1E6E73]"
                        : "hover:bg-[#F9FCFB]"
                    }`}
                  >
                    <td className="px-[18px] py-4 align-top">
                      <span
                        className="inline-flex items-center px-2.5 py-[4.5px] rounded-full border border-[#2FE0C8]/35 font-poppins font-bold text-[12px] uppercase tracking-[0.16em] whitespace-nowrap"
                        style={{
                          backgroundColor: state.badgeBg,
                          color: state.badgeText,
                        }}
                      >
                        {state.label}
                      </span>
                    </td>
                    <td className="px-[18px] py-4 font-poppins font-normal text-[14.5px] leading-[23.92px] text-[#0B1F22] align-top">
                      {state.meaning}
                    </td>
                    <td className="px-[18px] py-4 align-top">
                      {state.isLiveLink ? (
                        <span className="font-poppins font-semibold text-[14.5px] leading-[23.93px] text-[#1E6E73]">
                          Yes
                        </span>
                      ) : (
                        <span className="font-poppins font-normal text-[14.5px] leading-[23.93px] text-[#8A9C9A]">
                          No
                        </span>
                      )}
                    </td>
                    <td className="px-[18px] py-4 font-poppins font-normal text-[14.5px] leading-[23.92px] text-[#0B1F22] align-top">
                      {state.menuFooterShow}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
