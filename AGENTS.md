<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep reference-gallery image data in the page and pass extra images to ReferenzTeaser so other pages retain their existing galleries.
- Keep career workday station data separate from its interactive presentation so each trade's schedule remains independently maintainable.
- CategoryBar renders its final label as H1 only when a page explicitly opts in, preserving heading hierarchy on other pages.
- Keep grouped career listings and availability in a browser-safe data module; use individual route files and the shared job layout for each role so links resolve independently.
- Keep the seven company-benefit chapters in a dedicated browser-safe interactive component so selection updates the photo and copy together without affecting other career sections.
- Keep employee perks in their own browser-safe list component so all perks remain visible independently of the company-benefit chapters.
- Use the optional JobSeite introduction slot for page-specific apprenticeship designs so other roles and the existing lower sections remain unchanged.
- Control shared job sections through page-specific inputs: empty requirements omit that section, and the benefits visibility option defaults to enabled so other roles remain unchanged.
- IONOS deployment must download both asset-pointer URLs and literal Lovable media URLs before building, then verify the affected live image URLs after SFTP upload; static hosting cannot serve Lovable's asset proxy itself.
- Keep application validation in a browser-safe schema module shared by the form and its tests so required-field rules are verified independently of presentation.
