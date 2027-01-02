import { useMemo, useState } from "react";
import UiIcon from "./UiIcon";

function readValue(record, path) {
    if (typeof path === "function") return path(record);
    return String(path || "").split(".").reduce((value, key) => value?.[key], record);
}

function ManagementTableTools({
    records = [],
    searchKeys,
    stats,
    filters,
    sortOptions,
    children
}) {
    const [query, setQuery] = useState("");
    const [selectedFilters, setSelectedFilters] = useState({});
    const sample = records[0] || {};
    const effectiveSearchKeys = searchKeys || [
        ...Object.keys(sample).filter((key) => {
            const value = sample[key];
            return !key.startsWith("_") && ["string", "number"].includes(typeof value);
        }),
        ...["postId.postTitle", "channelId.channelName", "userId.name", "clientId.clientName"].filter((path) => typeof readValue(sample, path) === "string")
    ];
    const statusKey = sample.status !== undefined ? "status" : sample.postStatus !== undefined ? "postStatus" : "";
    const automaticFilters = [
        sample.role !== undefined && { key: "role", label: "All Roles", options: [...new Set(records.map((record) => record.role).filter(Boolean))].map((value) => ({ value, label: value })) },
        statusKey && { key: statusKey, label: "All Status", options: [...new Set(records.map((record) => record[statusKey]).filter(Boolean))].map((value) => ({ value, label: value })) },
        sample.activityType !== undefined && { key: "activityType", label: "All Activity Types", options: [...new Set(records.map((record) => record.activityType).filter(Boolean))].map((value) => ({ value, label: value })) }
    ].filter(Boolean);
    const effectiveFilters = filters || automaticFilters;
    const detectedSortKey = ["createdDate", "publishedAt", "scheduledDate", "activityDate", "name", "postTitle", "clientName", "channelName"].find((key) => sample[key] !== undefined);
    const effectiveSortOptions = sortOptions || (detectedSortKey ? [
        { value: "primary-asc", label: `Sort by: ${detectedSortKey === "createdDate" || detectedSortKey.endsWith("Date") || detectedSortKey.endsWith("At") ? "Oldest First" : "A to Z"}`, key: detectedSortKey, direction: "asc" },
        { value: "primary-desc", label: `Sort by: ${detectedSortKey === "createdDate" || detectedSortKey.endsWith("Date") || detectedSortKey.endsWith("At") ? "Newest First" : "Z to A"}`, key: detectedSortKey, direction: "desc" }
    ] : []);
    const [sortBy, setSortBy] = useState("");
    const activeSortValue = sortBy || effectiveSortOptions[0]?.value || "";

    const effectiveStats = stats || (() => {
        const values = statusKey ? records.map((record) => record[statusKey]).filter(Boolean) : [];
        const distinctStatuses = [...new Set(values)];
        const metrics = [{ label: "Total Records", value: records.length, icon: "posts", tone: "blue" }];
        if (sample.role !== undefined) metrics.push({ label: "User Roles", value: new Set(records.map((record) => record.role).filter(Boolean)).size, icon: "shield", tone: "purple" });
        for (const [status, label, icon, tone] of [["Active", "Active", "check", "green"], ["Inactive", "Inactive", "alert", "red"], ["Scheduled", "Scheduled", "clock", "purple"], ["Published", "Published", "check", "green"], ["Failed", "Failed", "alert", "red"]]) {
            if (distinctStatuses.includes(status)) metrics.push({ label, value: values.filter((value) => value === status).length, icon, tone });
        }
        if (metrics.length === 1 && distinctStatuses.length) {
            distinctStatuses.slice(0, 3).forEach((status) => metrics.push({ label: status, value: values.filter((value) => value === status).length, icon: "activity", tone: "teal" }));
        }
        return metrics.slice(0, 4);
    })();

    const visibleRecords = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();
        const filtered = records.filter((record) => {
            const matchesSearch = !normalizedQuery || effectiveSearchKeys.some((key) =>
                String(readValue(record, key) ?? "").toLowerCase().includes(normalizedQuery)
            );
            if (!matchesSearch) return false;

            return effectiveFilters.every((filter) => {
                const selected = selectedFilters[filter.key] || "";
                if (!selected) return true;
                const value = readValue(record, filter.key);
                if (filter.matches) return filter.matches(value, selected, record);
                return String(value ?? "") === selected;
            });
        });

        const activeSort = effectiveSortOptions.find((option) => option.value === activeSortValue);
        if (!activeSort) return filtered;

        return [...filtered].sort((left, right) => {
            const leftValue = readValue(left, activeSort.key);
            const rightValue = readValue(right, activeSort.key);
            const leftDate = leftValue ? new Date(leftValue).getTime() : NaN;
            const rightDate = rightValue ? new Date(rightValue).getTime() : NaN;
            const bothDates = Number.isFinite(leftDate) && Number.isFinite(rightDate);
            const comparison = bothDates
                ? leftDate - rightDate
                : String(leftValue ?? "").localeCompare(String(rightValue ?? ""), undefined, { numeric: true, sensitivity: "base" });
            return activeSort.direction === "desc" ? -comparison : comparison;
        });
    }, [records, effectiveSearchKeys, query, effectiveFilters, selectedFilters, effectiveSortOptions, activeSortValue]);

    return <>
        <section className="table-stat-grid" aria-label="Table statistics">
            {effectiveStats.map((stat) => <article className={`table-stat-card tone-${stat.tone || "blue"}`} key={stat.label}>
                <span className="table-stat-icon"><UiIcon name={stat.icon || "activity"} size={18} /></span>
                <span className="table-stat-copy"><strong>{stat.value}</strong><small>{stat.label}</small></span>
            </article>)}
        </section>

        <section className="table-tools" aria-label="Search and filter table">
            <label className="table-search-field"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m16 16 5 5" /></svg><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={effectiveSearchKeys.some((key) => key === "name" || key === "email" || key === "clientName") ? "Search by name or email..." : effectiveSearchKeys.some((key) => key.includes("postTitle")) ? "Search posts..." : effectiveSearchKeys.some((key) => key.includes("description")) ? "Search records or descriptions..." : "Search records..."} aria-label="Search table" /></label>
            {effectiveFilters.map((filter) => <select key={filter.key} aria-label={filter.label} value={selectedFilters[filter.key] || ""} onChange={(event) => setSelectedFilters((current) => ({ ...current, [filter.key]: event.target.value }))}>
                <option value="">{filter.label}</option>
                {filter.options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>)}
            {effectiveSortOptions.length > 0 && <select aria-label="Sort table" value={activeSortValue} onChange={(event) => setSortBy(event.target.value)}>
                {effectiveSortOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>}
            <span className="table-result-count">{visibleRecords.length} of {records.length}</span>
        </section>
        {records.length > 0 && visibleRecords.length === 0 && <p className="table-no-results">No records match these search and filter settings.</p>}
        {children(visibleRecords)}
    </>;
}

export default ManagementTableTools;
