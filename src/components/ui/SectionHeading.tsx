export default function SectionHeading({
  title,
  overline,
}: {
  title: string;
  overline: string;
}) {
  return (
    <>
      <p className="eyebrow">{overline}</p>
      <h2>
        {title}
        <span>.</span>
      </h2>
    </>
  );
}
