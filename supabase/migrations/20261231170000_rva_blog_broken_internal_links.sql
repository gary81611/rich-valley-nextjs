-- RVA blog sidebar links. Rewrites only the five broken internal_links URLs.
-- Family post currently stores /adventures/family-* (rendered as /family-* by normalizeRvaLegacyPath)
-- plus /accommodations/glamping. Corporate post stores /corporate-team-building.
-- Link text is unchanged. Other URLs, including /adventures/mountain-biking, stay as stored.
-- Apply after the matching 301s are live. Safe to re-run: already-correct URLs do not match.

UPDATE blog_posts
SET internal_links = (
  SELECT COALESCE(
    jsonb_agg(
      CASE elem->>'url'
        WHEN '/accommodations/glamping' THEN jsonb_set(elem, '{url}', '"/elevated-camping"'::jsonb)
        WHEN '/adventures/family-biking' THEN jsonb_set(elem, '{url}', '"/adventures/mountain-biking"'::jsonb)
        WHEN '/family-biking' THEN jsonb_set(elem, '{url}', '"/adventures/mountain-biking"'::jsonb)
        WHEN '/adventures/family-fly-fishing' THEN jsonb_set(elem, '{url}', '"/fly-fishing"'::jsonb)
        WHEN '/family-fly-fishing' THEN jsonb_set(elem, '{url}', '"/fly-fishing"'::jsonb)
        WHEN '/adventures/family-hiking' THEN jsonb_set(elem, '{url}', '"/hiking"'::jsonb)
        WHEN '/family-hiking' THEN jsonb_set(elem, '{url}', '"/hiking"'::jsonb)
        ELSE elem
      END
      ORDER BY ord
    ),
    '[]'::jsonb
  )
  FROM jsonb_array_elements(internal_links) WITH ORDINALITY AS t(elem, ord)
)
WHERE site_key = 'rva'
  AND slug = 'summer-family-activities-in-aspen-best-adventures-2024'
  AND internal_links::text ~ '/accommodations/glamping|/adventures/family-biking|/family-biking|/adventures/family-fly-fishing|/family-fly-fishing|/adventures/family-hiking|/family-hiking';

UPDATE blog_posts
SET internal_links = (
  SELECT COALESCE(
    jsonb_agg(
      CASE elem->>'url'
        WHEN '/corporate-team-building' THEN jsonb_set(elem, '{url}', '"/services"'::jsonb)
        ELSE elem
      END
      ORDER BY ord
    ),
    '[]'::jsonb
  )
  FROM jsonb_array_elements(internal_links) WITH ORDINALITY AS t(elem, ord)
)
WHERE site_key = 'rva'
  AND slug = 'corporate-team-building-aspen-outdoor-adventures-rva'
  AND internal_links::text LIKE '%/corporate-team-building%';
