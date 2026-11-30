function RecordCard({ record }) {
  return (
    <article>
      <h2>{record.Name}</h2>
      <p>{record.Location}</p>
      <p>{record["Recreation visitors in 2019"]} visitors in 2019</p>
    </article>
  );
}

export default RecordCard;
