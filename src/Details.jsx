function Details({ record }) {
  if (record === undefined) {
    return <p>Press Details on a park to see more.</p>;
  }

  return (
    <article>
      <h2>{record.Name}</h2>
      <img src={record.Image} alt={record.Name} width="500" />
      <p>
        {record.Location} · established {record["Date established"]}
      </p>
      <p>{record["Area in acres"]} acres</p>
      <p>{record.Description}</p>
    </article>
  );
}

export default Details;
