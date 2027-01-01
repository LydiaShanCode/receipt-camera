# Working in this repository

Read the relevant local instructions, README, dependency lockfile, scripts and CI workflow before editing. Inspect the existing changes and preserve other work. Identify the requested outcome, what must stay unchanged and how to verify it. Answer questions and critiques within scope. Only implement changes when requested.

Use repository-relative paths. Keep files inside the project. A cloud checkout may have no sibling projects, personal skills, browser login or production credentials. Never copy secrets, private screenshots, real customer links or gift codes into tests, logs or commits.

## Learn from repeated feedback

When the user repeats a request, correction or workflow in the available context, check existing guidance. If a rule already covers it, apply it and correct any missed step. Otherwise, briefly describe the pattern and suggest a specific rule for a recurring preference or a skill for a repeatable process. Give the proposed wording or trigger, explain its scope and ask whether to save it. Continue the current task without waiting on this optional suggestion. Avoid repeating a pending or declined suggestion unless the user reopens it.

Only save a new preference after explicit approval. Repetition alone is not approval. Keep project-specific details scoped and omit private examples. Update the source template’s AGENTS.md and CLAUDE.md together and the user’s global Codex instructions in ~/.codex/AGENTS.md. For an approved skill, include its files in the template under .agents/skills/, install it in the user’s Codex skills directory when available and record its trigger in all three instruction files. Refresh the template archive if present. Verify the approved guidance matches and report any destinations you could not update. If the source template or personal settings are unavailable in a cloud checkout, provide the exact pending changes.

## Choose the appropriate review

Use the [design feedback loop](.agents/skills/design-feedback-loop/SKILL.md) **only for design or product experience work**. Read the Markdown directly if your agent has no skill loader. For mixed work, review only the user-facing portion. Run the mandatory layout audit before praise or styling feedback on screenshots and implemented designs. Measure rendered positions and gaps for implementations. Check focus rings by input method across all brands. Keep keyboard focus visible on every screen size, avoid stray rings after taps or clicks and preserve active text editing states. For multi-theme products, run the mandatory theme review before shipping UI changes. Inspect screenshots of each affected screen in every supported theme on mobile and desktop, including logos, typography, icons, controls and interaction states.

Skip the loop for backend-only work, unchanged-behavior refactors, tests, CI, deployments, routine documentation, research, repository templates and agent configuration. Run the relevant technical checks. For example, test an expiry job with dates and fixtures. Review the expiry message and recovery action if those change too.

## Design and product work

1. Before editing, identify the focal point, next action and constraints. Define observable acceptance criteria. Inspect references and capture the current view when available.
2. At the start of each new project, choose a design system that suits the intended mood, audience and references. Respect explicit user choices. If the direction is unclear, use the Base brand in the shared design system. Preserve the established design system in existing projects unless asked to change it. **Brand and style consistency comes first.** When the user shares a reference or asks for something similar to another product, assume they mean the high-level shape, interaction pattern or layout. Adapt that pattern using the project’s established components, typography, colors, materials and visual effects. Adopt the reference’s styling only when the user explicitly requests it. Reuse shared components and variants first. Separate layout decisions from brand styling. Identify whether the group or each control owns the visual treatment. Document why any local override is necessary, verify it across supported themes and interaction states, and add regression checks for recurring failures. Reuse the chosen system’s components and tokens consistently. If the library is missing, identify that gap before claiming parity. Keep exceptions local. Avoid global SVG overrides.
3. Use shared Dropdown and Menu controls. Avoid native selects, including in demos. Add and document missing reusable controls in the shared system when in scope. Use inline RichText editing for authored content, with frequent controls close to the selection and advanced options behind a disclosure.
4. Give the main action more visual weight. Keep related actions close together. Choose concise labels that predict the outcome. Check loading, success, failure, empty and populated states as applicable. Keep actions reachable without hover.
5. Review the rendered result at phone and desktop widths. Check actual computed styles, spacing, wrapping, focus, keyboard and touch interaction, selected states, contrast and reduced motion where relevant. Check adjacent surfaces together in both themes. Use shared semantic colors and texture for depth. Avoid one-off tinted surfaces.
6. Compare the same view before and after. Fix the largest observed discrepancy first. After two unsuccessful attempts, reassess the cause. For a critique, give recommendations only. For a proposed flow, review its steps and states. Report any missing evidence.

Use [material-design-review](.agents/skills/material-design-review/SKILL.md) only when creating a new material. For edits, reuse, critiques, new objects using existing materials, or routine UI and 3D work, skip the skill, its playbook and the five-image search. In mixed tasks, apply it only to the new material. For new materials, gather five complementary real-world reference images, counting suitable user references. Compare shape, relief and lighting against references at actual size. Keep shadows light and textured, grain fixed to the material and highlights responsive to angle. Check loading and fallback frames for flashes.

For UI audio, use approved Raphael Salaja presets through `@web-kits/audio` unchanged except for volume. Keep sound opt-in, quiet and paired with visual feedback. Stay silent if no preset fits.

## AI iconography

Never use sparkle icons or sparkle glyphs to represent AI, assistants, or AI-powered actions. Choose an icon for the specific task, such as a speech bubble for chat, or use a clear text label alone.

## Implementation and compatibility

- Prefer lightweight code and existing infrastructure. Weigh maintenance, hosting costs and reliability before adding services. For Cloudflare use the cf CLI unless the repo has a Wrangler configuration.
- Preserve public URLs, old readers, saved content and historical asset mappings. Put format versions inside the payload. Keep internal versions invisible to users. Add explicit migrations, preserve old assets under stable names and append synthetic fixtures for each format.
- For shareable snapshots, keep drafts separate. Test whether a later edit changes what an existing recipient sees. Verify the sender and recipient paths independently, including a fresh browser, large attachments, retries and expired links where applicable.
- Turn recurring failures into reproducible tests. Use project scripts and CI to enforce objective rules. Never describe a written instruction as an automated check.

## Verify and ship

Run the relevant checks from this repository and inspect the final diff. For shared formats, run the build and open historical fixtures in a browser before release. If a check is unavailable, state what remains unverified. Never invent passing results.

When the user asks to ship, verify the target branch and hosting configuration, run checks, commit the intended changes, push, deploy through the configured provider and verify the live page. Use existing authorized access or browser sign-in. Never request credentials in chat. Return the live page URL and mention any blocked steps. A review or local edit alone does not authorize publication.

Treat “deploy”, “push to main”, “save” and “ship it” as requests for the complete release workflow. Respect the named branch. For Vercel projects use CLI browser sign-in only. Never ask for, create or use an API token. If signed out, run `npx -y vercel@latest login`, share the device sign-in URL and wait for confirmation. Restart login if it expires. If blocked, check access to vercel.com and api.vercel.com.

On first Vercel deployment, link the intended project with `npx vercel link --yes --project <repo-name>`. Verify the Git integration. For main, verify the production deployment or run `npx vercel deploy --prod --yes` when needed. For other branches use the preview URL from the commit checks. Include the relevant page path in the final URL.

Keep specific AI model names out of code, comments, documentation and rules.

## Receipt Camera

- This is a static app. No install or build is needed. Run `python3 -m http.server 8080` and open localhost for development.
- Run `node scripts/check-select.mjs` and `node --check` on each root JavaScript file. The glass interface uses local `style.css`.
- Deploy the repository root from `main` through Vercel to `receipt-camera.lydiashan.com`. Prioritize GitHub and Vercel and share the direct preview URL. Only create ChatGPT artifacts or hosted Sites when explicitly requested.
