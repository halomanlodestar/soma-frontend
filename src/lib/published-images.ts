// Only the public, published bucket is eligible for Next's image proxy.
export const publishedImages = {
  protocol: "https",
  hostname: "cdn.soggyroll.art",
  port: "",
  pathname: "/published/**",
} as const;

export const publishedImagePrefix = `https://${publishedImages.hostname}/published/`;
