import { Navigate, useParams } from "react-router-dom";

// Old slugs still linked from the homepage and elsewhere
const aliases: Record<string, string> = {
  pensions: "retirement-services",
  insurance: "protection",
};

/** Sends the former per-segment URLs to their section on /services. */
export default function ServicesRedirect() {
  const { segment = "", area, product } = useParams();

  if (product) {
    return (
      <Navigate to={`/services/alternative-investments/${product}`} replace />
    );
  }

  const anchor = area ?? aliases[segment] ?? segment;
  return <Navigate to={`/services#${anchor}`} replace />;
}
