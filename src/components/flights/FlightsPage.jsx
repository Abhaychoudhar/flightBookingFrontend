import FlightResults from "./FlightResults";
import FlightSearchForm from "./FlightSearchForm";

function FlightsPage(props) {
  return (
    <main className="page-stack">
      <FlightSearchForm {...props} />
      <FlightResults {...props} />
    </main>
  );
}

export default FlightsPage;
