export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/cpanel", "/api", "/cart", "/wishlist", "/edit"] },
  };
}
