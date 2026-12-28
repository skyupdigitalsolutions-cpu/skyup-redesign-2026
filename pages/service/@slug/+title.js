// pages/service/@slug/+title.js
import { SERVICE_META } from "@/data/services";

export default function (pageContext) {
  const slug = pageContext.routeParams?.slug;
  const meta = slug ? SERVICE_META[slug] : null;
  return meta?.title || "Skyup Digital Solutions";
}
