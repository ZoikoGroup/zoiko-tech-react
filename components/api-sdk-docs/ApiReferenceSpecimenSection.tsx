"use client";

import { useState } from "react";

type SpecimenItemId =
  | "overview"
  | "authentication"
  | "list-resources"
  | "get-resource"
  | "create-resource"
  | "errors"
  | "versions";

const specimenDetails: Record<
  SpecimenItemId,
  {
    method: string;
    path: string;
    title: string;
    summary: string;
    auth: string;
    request: string;
    response: string;
    error: string;
  }
> = {
  overview: {
    method: "DOC",
    path: "/v<n>/overview",
    title: "Overview",
    summary:
      "Placeholder reference overview. Real service conventions, base hosts and versioning rules appear once an API version is published.",
    auth: "Server-side Bearer credential placeholder; never embed secrets in client bundles.",
    request: "GET /v<n>/overview\nAuthorization: Bearer <API_KEY>",
    response: '{\n  "status": "placeholder",\n  "version": "v<n>"\n}',
    error: '{\n  "error": "<code>",\n  "message": "<message>"\n}',
  },
  authentication: {
    method: "AUTH",
    path: "Authorization: Bearer <API_KEY>",
    title: "Authentication",
    summary:
      "Bearer credential sent from your server. Never expose credentials in browsers or mobile apps.",
    auth: "All server-side API calls would include an Authorization Bearer header.",
    request: "GET /v<n>/resources\nAuthorization: Bearer <API_KEY>",
    response: '{\n  "authenticated": false,\n  "note": "Specimen only"\n}',
    error: '{\n  "error": "unauthorized",\n  "message": "<message>"\n}',
  },
  "list-resources": {
    method: "GET",
    path: "/v<n>/resources",
    title: "List resources",
    summary:
      "Returns a paginated list. Summary, auth, parameters, schema, examples, responses and errors would all appear on one anchored page.",
    auth: "Bearer credential sent from your server. Never expose credentials in browsers or mobile apps.",
    request: "GET /v<n>/resources?limit=10\nAuthorization: Bearer <API_KEY>",
    response:
      '{\n  "data": [ … ],\n  "next_cursor": null,\n  "request_id": "<id>"\n}',
    error: '{\n  "error": "<code>",\n  "message": "<message>"\n}',
  },
  "get-resource": {
    method: "GET",
    path: "/v<n>/resources/{id}",
    title: "Get a resource",
    summary:
      "Illustrative placeholder for fetching a single resource by identifier once published.",
    auth: "Bearer credential sent from your server. Never expose credentials in browsers or mobile apps.",
    request: "GET /v<n>/resources/<id>\nAuthorization: Bearer <API_KEY>",
    response: '{\n  "id": "<id>",\n  "request_id": "<id>"\n}',
    error: '{\n  "error": "not_found",\n  "message": "<message>"\n}',
  },
  "create-resource": {
    method: "POST",
    path: "/v<n>/resources",
    title: "Create a resource",
    summary:
      "Illustrative placeholder for creating a resource with server-side credentials.",
    auth: "Bearer credential sent from your server. Never expose credentials in browsers or mobile apps.",
    request: "POST /v<n>/resources\nAuthorization: Bearer <API_KEY>",
    response: '{\n  "created": false,\n  "request_id": "<id>"\n}',
    error: '{\n  "error": "invalid_request",\n  "message": "<message>"\n}',
  },
  errors: {
    method: "ERR",
    path: "/v<n>/errors",
    title: "Errors",
    summary:
      "Standard HTTP status meanings plus structured request identifiers appear in the Errors section below.",
    auth: "No credentials required for public reference schemas once published.",
    request: "GET /v<n>/resources?limit=invalid",
    response: '{\n  "status": 400,\n  "request_id": "<id>"\n}',
    error: '{\n  "error": "<code>",\n  "message": "<message>"\n}',
  },
  versions: {
    method: "VER",
    path: "/v<n>/versions",
    title: "Versions",
    summary:
      "Version lifecycles, release dates and migration notices appear once APIs are verified and published.",
    auth: "Refer to Versions & changes for lifecycle definitions.",
    request: "GET /v<n>/versions",
    response: '{\n  "versions": []\n}',
    error: '{\n  "error": "<code>",\n  "message": "<message>"\n}',
  },
};

export function ApiReferenceSpecimenSection() {
  const [selectedId, setSelectedId] =
    useState<SpecimenItemId>("list-resources");
  const active = specimenDetails[selectedId];

  function navButton(
    id: SpecimenItemId,
    label: string,
    badge?: string
  ) {
    const isActive = selectedId === id;
    return (
      <button
        key={id}
        type="button"
        onClick={() => setSelectedId(id)}
        className={`flex h-[38.28px] w-full cursor-pointer items-center gap-2 rounded-[8px] px-2 text-left transition-colors ${
          isActive
            ? "bg-[#012226] text-white"
            : "text-[#0B1F22] hover:bg-[#E6F4F2]"
        }`}
      >
        {badge && (
          <span
            className={`rounded-[4px] px-[6px] py-[2px] font-[family-name:var(--font-poppins)] text-[9.5px] font-bold ${
              isActive
                ? "bg-[#2FE0C8] text-[#001415]"
                : "bg-[#DDF4F2] text-[#17585C]"
            }`}
          >
            {badge}
          </span>
        )}
        <span className="truncate font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px]">
          {label}
        </span>
      </button>
    );
  }

  return (
    <section
      id="api-reference"
      className="w-full scroll-mt-24 bg-white py-[50px]"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1724:8720) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              API REFERENCE
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Built for scanning, copying and linking
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            A specimen of the three-pane reference layout. Endpoint names,
            fields and responses below are placeholders — not a published API.
          </p>
        </div>

        {/* Three-Pane Specimen Layout (#1724:8729) */}
        <div className="mt-[44px] grid grid-cols-1 overflow-hidden rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_30px_60px_0_rgba(1,34,38,0.1)] lg:grid-cols-[240px_minmax(0,1fr)_380px] lg:min-h-[541.88px]">
          {/* Left Navigation Sidebar (#1724:8730) */}
          <aside className="flex flex-col border-b-[0.8px] border-[#D5E8E6] bg-[#F4FAF9] px-[14px] py-[18px] lg:border-b-0 lg:border-r-[0.8px]">
            <p className="px-2 pb-1.5 pt-2 font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#51666A]">
              GETTING STARTED
            </p>
            <div className="flex flex-col gap-0.5">
              {navButton("overview", "Overview")}
              {navButton("authentication", "Authentication")}
            </div>

            <p className="px-2 pb-1.5 pt-4 font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#51666A]">
              RESOURCES
            </p>
            <div className="flex flex-col gap-0.5">
              {navButton("list-resources", "List resources", "GET")}
              {navButton("get-resource", "Get a resource", "GET")}
              {navButton("create-resource", "Create a resource", "POST")}
            </div>

            <p className="px-2 pb-1.5 pt-4 font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#51666A]">
              REFERENCE
            </p>
            <div className="flex flex-col gap-0.5">
              {navButton("errors", "Errors")}
              {navButton("versions", "Versions")}
            </div>
          </aside>

          {/* Center Endpoint Documentation Pane (#1724:8765) */}
          <div className="flex flex-col p-6 sm:p-[28px]">
            <div>
              <span className="inline-flex items-center gap-[6px] rounded-full bg-[#FFF3DA] px-[10px] py-[5px]">
                <span className="h-[6px] w-[6px] rounded-[3px] bg-[#8A5E00]" />
                <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#8A5E00]">
                  SPECIMEN
                </span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-[10px] pt-[10px]">
              <span className="rounded-[6px] bg-[#1E6E73] px-[10px] py-1 font-[family-name:var(--font-poppins)] text-[12px] font-bold text-white">
                {active.method}
              </span>
              <code className="font-mono text-[14px] text-[#0B1F22]">
                {active.path}
              </code>
            </div>

            <h3 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[24px] font-bold leading-[26.88px] tracking-[-0.025em] text-[#0B1F22]">
              {active.title}
            </h3>

            <p className="mt-2 font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#51666A]">
              {active.summary}
            </p>

            <h4 className="pt-5 font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#51666A]">
              AUTHENTICATION
            </h4>
            <p className="pt-2 font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
              {active.auth}
            </p>

            <h4 className="pt-5 font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#51666A]">
              QUERY PARAMETERS
            </h4>

            <div className="mt-2 overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b-[0.8px] border-[#D5E8E6] bg-[#F8FCFB]">
                    <th className="p-[10px] font-[family-name:var(--font-poppins)] text-[12px] font-semibold leading-[19.8px] text-[#51666A]">
                      Name
                    </th>
                    <th className="p-[10px] font-[family-name:var(--font-poppins)] text-[12px] font-semibold leading-[19.8px] text-[#51666A]">
                      Type
                    </th>
                    <th className="p-[10px] font-[family-name:var(--font-poppins)] text-[12px] font-semibold leading-[19.8px] text-[#51666A]">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-[0.8px] border-[#D5E8E6]">
                    <td className="p-[10px]">
                      <code className="inline-block rounded-[4px] bg-[#EEF6F5] px-1.5 py-0.5 font-mono text-[12.5px] text-[#0B1F22]">
                        limit
                      </code>
                    </td>
                    <td className="p-[10px] font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#0B1F22]">
                      integer
                    </td>
                    <td className="p-[10px] font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#0B1F22]">
                      Maximum items to return (placeholder).
                    </td>
                  </tr>
                  <tr className="border-b-[0.8px] border-[#D5E8E6]">
                    <td className="p-[10px]">
                      <code className="inline-block rounded-[4px] bg-[#EEF6F5] px-1.5 py-0.5 font-mono text-[12.5px] text-[#0B1F22]">
                        cursor
                      </code>
                    </td>
                    <td className="p-[10px] font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#0B1F22]">
                      string
                    </td>
                    <td className="p-[10px] font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#0B1F22]">
                      Opaque pagination cursor.
                    </td>
                  </tr>
                  <tr className="border-b-[0.8px] border-[#D5E8E6]">
                    <td className="p-[10px]">
                      <code className="inline-block rounded-[4px] bg-[#EEF6F5] px-1.5 py-0.5 font-mono text-[12.5px] text-[#0B1F22]">
                        filter
                      </code>
                    </td>
                    <td className="p-[10px] font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#0B1F22]">
                      string
                    </td>
                    <td className="p-[10px] font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#0B1F22]">
                      Optional filter expression (placeholder).
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Dark Specimen Panel (#1724:8830) */}
          <div className="relative flex flex-col bg-[#011417] p-5">
            <span className="absolute right-[14px] top-[14px] rounded-[6px] border-[0.8px] border-[#F2C978]/50 px-2 py-[3px] font-[family-name:var(--font-poppins)] text-[10px] font-bold tracking-[0.14em] text-[#F2C978]">
              SPECIMEN
            </span>

            <h4 className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7FA6A2]">
              REQUEST
            </h4>
            <pre className="overflow-x-auto pt-2 font-mono text-[12.5px] leading-[21.25px] text-[#E6F2F1]">
              {selectedId === "list-resources" ? (
                <>
                  {"GET /v<n>/resources?limit="}
                  <span className="text-[#F2C978]">10</span>
                  {"\nAuthorization: Bearer "}
                  <span className="text-[#F2C978]">&lt;API_KEY&gt;</span>
                </>
              ) : (
                active.request
              )}
            </pre>

            <h4 className="pt-[18px] font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7FA6A2]">
              RESPONSE · 200
            </h4>
            <pre className="overflow-x-auto pt-2 font-mono text-[12.5px] leading-[21.25px] text-[#E6F2F1]">
              {selectedId === "list-resources" ? (
                <>
                  {"{\n  "}
                  <span className="text-[#2FE0C8]">&quot;data&quot;</span>
                  {": [ … ],\n  "}
                  <span className="text-[#2FE0C8]">
                    &quot;next_cursor&quot;
                  </span>
                  {": "}
                  <span className="text-[#F2C978]">null</span>
                  {",\n  "}
                  <span className="text-[#2FE0C8]">&quot;request_id&quot;</span>
                  {": "}
                  <span className="text-[#F2C978]">&quot;&lt;id&gt;&quot;</span>
                  {"\n}"}
                </>
              ) : (
                active.response
              )}
            </pre>

            <h4 className="pt-[18px] font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7FA6A2]">
              ERROR · 401
            </h4>
            <pre className="overflow-x-auto pb-2 pt-2 font-mono text-[12.5px] leading-[21.25px] text-[#E6F2F1]">
              {selectedId === "list-resources" ? (
                <>
                  {"{\n  "}
                  <span className="text-[#2FE0C8]">&quot;error&quot;</span>
                  {": "}
                  <span className="text-[#F2C978]">
                    &quot;&lt;code&gt;&quot;
                  </span>
                  {",\n  "}
                  <span className="text-[#2FE0C8]">&quot;message&quot;</span>
                  {": "}
                  <span className="text-[#F2C978]">
                    &quot;&lt;message&gt;&quot;
                  </span>
                  {"\n}"}
                </>
              ) : (
                active.error
              )}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
