-- Storage RLS for BoardCDN bucket
-- Allow public read, authenticated write

-- Allow public to view/download files
CREATE POLICY "Public read BoardCDN"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'BoardCDN');

-- Allow authenticated users to upload files
CREATE POLICY "Authenticated upload BoardCDN"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'BoardCDN');

-- Allow authenticated users to update files
CREATE POLICY "Authenticated update BoardCDN"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'BoardCDN')
WITH CHECK (bucket_id = 'BoardCDN');

-- Allow authenticated users to delete files
CREATE POLICY "Authenticated delete BoardCDN"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'BoardCDN');
