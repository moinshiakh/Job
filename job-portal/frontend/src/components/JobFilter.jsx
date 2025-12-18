export default function JobFilter({ filters, setFilters }) {
  return (
    <div className="job-filter">
      <input
        type="text"
        placeholder="Location"
        value={filters.location || ""}
        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
      />
      <select value={filters.type || ""} onChange={(e) => setFilters({ ...filters, type: e.target.value })}>
        <option value="">All Types</option>
        <option value="full-time">Full-time</option>
        <option value="part-time">Part-time</option>
      </select>
      <select value={filters.experience || ""} onChange={(e) => setFilters({ ...filters, experience: e.target.value })}>
        <option value="">All Levels</option>
        <option value="entry">Entry</option>
        <option value="mid">Mid</option>
        <option value="senior">Senior</option>
      </select>
    </div>
  );
}
