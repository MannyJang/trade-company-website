// Future Supabase server client helpers belong here.
// Initialize clients lazily inside functions after environment variables exist.
export function getSupabaseServerClientPlaceholder() {
  throw new Error("Supabase is not configured yet.");
}
