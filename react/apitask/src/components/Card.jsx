function Card({ image, title, extra }) {
  return (
    <div className="card">
      {image && <img src={image} alt={title} />}
      <h3>{title}</h3>
      {extra && <p>{extra}</p>}
    </div>
  );
}

export default Card;
