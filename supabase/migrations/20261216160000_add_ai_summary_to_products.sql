-- AI summary of a product's reviews (specs/ai-summary.md).

alter table public.products
add column ai_summary text,
-- Date of the newest review the summary covers: a slow generation must not
-- overwrite the result of a newer one.
add column ai_summary_at timestamptz;
