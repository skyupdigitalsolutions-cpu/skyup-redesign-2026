// pages/service/@slug/+metaDescription.js
import { SERVICE_META } from "@/data/services";

export function metaDescription(pageContext) {
  const slug = pageContext.routeParams?.slug;
  const meta = slug ? SERVICE_META[slug] : null;
  return meta?.description || "";
}
