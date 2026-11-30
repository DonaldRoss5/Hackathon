import { useState } from "react";
import useFetchData from "./useFetchData.js";
import RecordCard from "./RecordCard.jsx";
import Details from "./Details.jsx";
import "./App.css";

function App() {
  const { records, loading, error } = useFetchData(
    "https://student-data-api.donaldwross24.workers.dev/api/v1/datasets/national-parks/records?limit=100",
  );
  const [query, setQuery] = useState("");
  const [chosenId, setChosenId] = useState("");

  const search = () => {
    setQuery(document.querySelector("#query").value);
  };

  if (loading) {
    return <p>Loading…</p>;
  }

  const shown = records.filter((record) =>
    record.Location.toLowerCase().includes(query.toLowerCase()),
  );
  const chosen = records.find((record) => record.id === chosenId);

  return (
    <div>
      <h1>Park Finder</h1>
      <p>
        A family planning a road trip needs to know which national parks are in
        the states they'll drive through because there are 62 parks spread
        across 31 states and territories. My page will let you type a state and
        show the parks there.
      </p>
      <p>{error}</p>
      <input type="text" id="query" placeholder="Search a state" />
      <button onClick={search}>Search</button>
      <Details record={chosen} />
      {shown.map((record) => (
        <RecordCard key={record.id} record={record} onChoose={setChosenId} />
      ))}
    </div>
  );
}

export default App;
