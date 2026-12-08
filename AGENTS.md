<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- One-page site: sections live in src/components/site/, content data in src/lib/site-data.ts. Why: copy and photos change in one place.
- Brand colours are tokens in src/styles.css (onyx, bronze, bronze-deep, limestone, slate, mist, mist-deep); use bronze-deep/mist-deep on Limestone for AA contrast.
- Map uses maplibre-gl with OpenFreeMap dark style, lazy-loaded behind ClientOnly. Why: CARTO tiles now need a key; maplibre breaks SSR.
- Quote form posts FormData to submitQuote (src/lib/quote.functions.ts), which stores rows in quote_requests and photos in the private quote-photos bucket via the admin client. Why: visitors get no table access.
- Tailwind custom breakpoint 'desk' (1100px) is defined in src/styles.css @theme; combine as md:max-desk: for tablet-only styles because desk: does not reliably override md:. Headline line-height goes in the text-size modifier (text-[..]/[0.98]) since cn() drops leading-* next to text-*.
