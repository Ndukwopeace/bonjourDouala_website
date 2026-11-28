// Set this only on the approved public build. Static exports capture the policy at build time.
export function isPublicIndexingEnabled() {
  return process.env.NODE_ENV !== "development" && process.env.BD_PUBLIC_INDEXING === "true";
}
