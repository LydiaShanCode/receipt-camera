# Cloud agent repository starter

On GitHub choose **Use this template** to start a new repository. For an existing project, copy the contents of this directory into the repository root, including the hidden .agents and .github directories. Merge existing rules and workflows instead of overwriting them. Commit the files so a fresh cloud checkout has the same guidance. AGENTS.md and CLAUDE.md carry the same instructions. Keep them synchronized. For agents without automatic discovery, direct them to read AGENTS.md first.

## Adapt once per project

- Record the actual install, development, build and test commands, the design system import path, and the deployment provider and branch in AGENTS.md. No application or design component library is bundled.
- Keep the two skill directories with their references. They work as ordinary Markdown. The sealed envelope example illustrates spacing and hierarchy specific to the card app.
- For web UI projects, run `node scripts/check-select.mjs` from the repo root. The included GitHub workflow runs this check on pushes and pull requests. It scans HTML and JavaScript or TypeScript source for common native select patterns, including examples. It can flag source strings or comments and cannot verify the rendered component. Omit the workflow and script for projects without web UI.
- Add the project's own build, historical fixtures and browser tests to CI. Include an older saved item and a newly created one. Verify the old item still opens with the same content after editing the new one. No application-specific tests or deployments run in this starter.
