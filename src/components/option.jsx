// A large title with a line of detail. It becomes a link when it has an address.
export default function Option({ title, detail, href }) {
  return (
    <div className="option">
      <h2>
        {href ? (
          <a href={href} target="_blank" rel="noreferrer">
            {title}
          </a>
        ) : (
          title
        )}
      </h2>
      <p>{detail}</p>
    </div>
  );
}
