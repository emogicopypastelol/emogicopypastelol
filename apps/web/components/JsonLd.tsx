/**
 * Server-rendered JSON-LD. "<" is escaped so a string such as "</script>" inside the data can't
 * close the tag early; JSON parsers read < back as "<".
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
