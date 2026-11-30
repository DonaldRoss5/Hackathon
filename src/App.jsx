import useFetchData from './useFetchData.js'
import RecordCard from './RecordCard.jsx'

function App() {
  const { records, loading, error } = useFetchData("https://student-data-api.donaldwross24.workers.dev/api/v1/datasets/national-parks/records?limit=100")

  if (loading) {
    return <p>Loading…</p>
  }

  return (
    <div>
      <h1>Park Finder</h1>
      <p>A family planning a road trip needs to know which national parks are in the states they'll drive through because there are 62 parks spread across 31 states and territories. My page will let you type a state and show the parks there.</p>
      <p>{error}</p>
      <RecordCard record={records[0]} />
      <RecordCard record={records[1]} />
    </div>
  )
}

export default App