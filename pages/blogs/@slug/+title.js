// pages/blog/@slug/+title.js
import { BLOGS } from "@/data/blogs";

export function title(pageContext) {
  const slug = pageContext.routeParams?.slug;
  const blog = slug ? BLOGS.find((b) => b.slug === slug) : null;
  return blog ? `${blog.title.trim()} | Skyup Digital Solutions` : "Blog | Skyup Digital Solutions";
}
