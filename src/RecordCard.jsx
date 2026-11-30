function RecordCard({ record, onChoose }) {
  const choose = () => {
    onChoose(record.id);
  };

  return (
    <article className="card">
      <h2>{record.Name}</h2>
      <p>{record.Location}</p>
      <p>{record["Recreation visitors in 2019"]} visitors in 2019</p>
      <button onClick={choose}>Details</button>
    </article>
  );
}

export default RecordCard;
