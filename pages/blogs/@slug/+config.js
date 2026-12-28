// pages/blog/@slug/+config.js
// Dynamic title and description per blog post.
import { BLOGS } from "@/data/blogs";

function title(pageContext) {
  const slug = pageContext.routeParams?.slug;
  const blog = slug ? BLOGS.find((b) => b.slug === slug) : null;
  return blog ? `${blog.title.trim()} | Skyup Digital Solutions` : "Blog | Skyup Digital Solutions";
}

function metaDescription(pageContext) {
  const slug = pageContext.routeParams?.slug;
  const blog = slug ? BLOGS.find((b) => b.slug === slug) : null;
  return blog?.description || "";
}

export default {
  title,
  metaDescription,
};
