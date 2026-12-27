function Filter({
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  specialOnly,
  setSpecialOnly,
  sortOrder,
  setSortOrder,
}) {
  return (
    <div className="courses-search">
      <label className="courses-search-label" htmlFor="search">
        Courses Filter
      </label>

      <div className="courses-search-controls">
        <input
          className="courses-search-input"
          type="text"
          id="search"
          placeholder="Enter Course Title"
          value={search}
          onChange={(event) => setSearch(event.target.value)} />

        <select
          id="type-filter"
          className="courses-search-select"
          aria-label="Filter Courses By Price"
          value={typeFilter}
          onChange={(event) => setTypeFilter(event.target.value)}>
          <option value="all">All Courses</option>
          <option value="free">Free Courses</option>
          <option value="paid">Paid Courses</option>
        </select>

        <label className="courses-special-filter">
          <input
            type="checkbox"
            checked={specialOnly}
            onChange={(event) => setSpecialOnly(event.target.checked)}
          />
          Special Courses Only
        </label>

        <div className="courses-sort">
          <select
            className="courses-search-select"
            aria-label="Sort Courses By Price"
            id="price-sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}>
          <option value="default">Default Sorting</option>
          <option value="highest">Highest Price</option>
          <option value="lowest">Lowest Price</option>
        </select>
        </div>

        <button
          className="courses-reset"
          type="button"
          onClick={() => {
            setSearch("");
            setTypeFilter("all");
            setSpecialOnly(false);
            setSortOrder("default");
          }}
          disabled={
            search === "" &&
            typeFilter === "all" &&
            !specialOnly &&
            sortOrder === "default"
          }>
          Reset
        </button>

      </div>
    </div>
  );
}

export default Filter;
