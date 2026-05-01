import { routeOptions } from "../../utils/flights";

function FlightSearchForm({ airports, busy, filters, onChangeFilters, onReset, onSearch }) {
  return (
    <section className="content-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Flight search</p>
          <h2>Find the right route with valid filters.</h2>
        </div>
        <button type="button" className="secondary-button" onClick={onReset}>
          Clear filters
        </button>
      </div>

      <form className="search-grid" onSubmit={onSearch}>
        <label>
          <span>Route</span>
          <select
            value={filters.route}
            onChange={(event) => onChangeFilters((current) => ({ ...current, route: event.target.value }))}
          >
            <option value="">All routes</option>
            {routeOptions(airports).map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Travel date</span>
          <input
            type="date"
            value={filters.tripDate}
            onChange={(event) => onChangeFilters((current) => ({ ...current, tripDate: event.target.value }))}
          />
        </label>

        <label>
          <span>Travellers</span>
          <input
            type="number"
            min="1"
            value={filters.travellers}
            onChange={(event) => onChangeFilters((current) => ({ ...current, travellers: event.target.value }))}
          />
        </label>

        <label>
          <span>Min price</span>
          <input
            type="number"
            min="0"
            value={filters.minPrice}
            onChange={(event) => onChangeFilters((current) => ({ ...current, minPrice: event.target.value }))}
          />
        </label>

        <label>
          <span>Max price</span>
          <input
            type="number"
            min="0"
            value={filters.maxPrice}
            onChange={(event) => onChangeFilters((current) => ({ ...current, maxPrice: event.target.value }))}
          />
        </label>

        <label>
          <span>Sort</span>
          <select
            value={filters.sort}
            onChange={(event) => onChangeFilters((current) => ({ ...current, sort: event.target.value }))}
          >
            <option value="price_ASC">Price low to high</option>
            <option value="price_DESC">Price high to low</option>
            <option value="departureTime_ASC">Earliest departure</option>
            <option value="departureTime_DESC">Latest departure</option>
          </select>
        </label>

        <button type="submit" className="primary-button" disabled={busy.search}>
          {busy.search ? "Searching..." : "Apply filters"}
        </button>
      </form>
    </section>
  );
}

export default FlightSearchForm;
