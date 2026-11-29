/* Supabase project for accounts and sync. Both values are safe to ship in the
 * app: the anon key only allows what the row-level security policies in
 * supabase/schema.sql allow (each user reads and writes their own row).
 *
 * Leave them empty and the app runs exactly as before: no Account section in
 * Settings, nothing leaves the device. Find them in Supabase under
 * Project Settings → API. */
window.IMO_SUPABASE = {
  url: "https://juhxrddldooauhbiqwxi.supabase.co",
  anonKey: "sb_publishable_K6wvE6Qph3EacSZn9yA9Nw_4It0A1AP",
  /* Deep link the iOS app returns to after Google / Apple sign-in. Add it to
   * Supabase → Authentication → URL Configuration → Redirect URLs. */
  nativeRedirect: "com.jacklyons.imo://auth-callback",
};
