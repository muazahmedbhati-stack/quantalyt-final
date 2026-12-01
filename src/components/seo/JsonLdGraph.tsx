interface JsonLdGraphProps {
  data: Record<string, unknown>;
}

/**
 * Renders a deterministic JSON-LD structured data script tag on the server.
 */
export function JsonLdGraph({ data }: JsonLdGraphProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
