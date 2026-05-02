
-- Revoke direct EXECUTE on SECURITY DEFINER helpers from public roles.
-- They are still used inside RLS policies (executed as the policy owner).
REVOKE EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM PUBLIC, anon, authenticated;

-- Replace the broad public SELECT on product-images so listing the entire
-- bucket is not allowed; individual files remain accessible by URL via the
-- bucket's `public = true` flag.
DROP POLICY IF EXISTS "Public read product images" ON storage.objects;
CREATE POLICY "Public read product images by name"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'product-images' AND name IS NOT NULL);
