// pages/service/@slug/+config.js
// Dynamic title and description per service slug.
// vike-react calls these functions with pageContext during render,
// so each /service/<slug> page gets its own <title> and meta description.
import { SERVICE_META } from "@/data/services";

function title(pageContext) {
  const slug = pageContext.routeParams?.slug;
  const meta = slug ? SERVICE_META[slug] : null;
  return meta?.title || "Skyup Digital Solutions";
}

function metaDescription(pageContext) {
  const slug = pageContext.routeParams?.slug;
  const meta = slug ? SERVICE_META[slug] : null;
  return meta?.description || "";
}

export default {
  title,
  metaDescription,
};
