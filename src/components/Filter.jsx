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
        Search Courses
      </label>

      <div className="courses-search-controls">
        <input
          className="courses-search-input"
          type="text"
          id="search"
          placeholder="Enter Course Title"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          className="courses-search-select"
          aria-label="Filter Courses By Price"
          value={typeFilter}
          onChange={(event) => setTypeFilter(event.target.value)}
        >
          <option value="all">All Courses</option>
          <option value="free">Free Courses</option>
          <option value="paid">Paid Courses</option>
        </select>

        <label className="courses-special-filter">
          <input
            type="checkbox"
            checked={specialOnly}
            onChange={(event) => setSpecialOnly(event.target.checked)}/>
          Special Courses Only
        </label>

        <button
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

        <label htmlFor="price-sort">Sort Price</label>
        <select
          id="price-sort"
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}>
          <option value="default">Default Sorting</option>
          <option value="lowest">Show Lowest Price First</option>
          <option value="highest">Show Highest Price First</option>
        </select>
      </div>
    </div>
  );
}
export default Filter;
