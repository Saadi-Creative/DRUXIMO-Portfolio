# Druximo Portfolio — Copilot Rules

## Scope of work
- Make the smallest change that fully answers the request.
- For small requests (one fix, one component, one style change): edit directly,
  skip project-wide searches and full builds unless the change could affect
  them. Reply in 2–4 sentences.
- For phase work: read docs/BRIEF.md and only the files the phase names.
  Do not read or change files outside that phase.

## Do not
- Do not run `npm run build`, lint, or tests unless the request asks for it
  or the change touches a file they check.
- Do not add libraries. Ask first.
- Do not change design tokens, copy, or motion outside the requested section.
- Do not add placeholder text, invented clients, testimonials, metrics, or
  results.
- Do not use yellow beyond the approved Navy & Amber accent.

## When verifying (phase work only)
- Run `npm run dev` and `npm run check:contrast` once at the end of the phase.
- Report what passed and what did not. Never claim a check passed unless it ran.

## Replies
- Be brief. Lead with what changed, then any open question (one at a time).
## Skills
- For any UI, layout, styling, or animation work, load the frontend-design skill first.
- Use a skill only when its description matches the task. Don't load skills for small edits.