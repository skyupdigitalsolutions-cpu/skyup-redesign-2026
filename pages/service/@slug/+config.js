// pages/service/@slug/+config.js
// Clear the inherited title from pages/service/+config.js so that
// +Head.jsx can set the per-service title from SERVICE_META.
export default {
  title: null,
  metaDescription: null,
};
