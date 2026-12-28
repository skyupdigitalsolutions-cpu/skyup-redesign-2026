// pages/service/@slug/+config.js
// Prevent the parent /service/+config.js title from being inherited.
// +Head.jsx reads SERVICE_META[slug] and renders the correct <title>.
export default {
  title: null,
  metaDescription: null,
};
