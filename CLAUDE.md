# Portfolio of Kuldeep Singh: notes for the next session

Status on 28 December 2026: finished and live at https://portfolio-kuldeep-two.vercel.app/.
How to run, edit, deploy and check it is in `README.md`. This file holds the rules, the decisions and what is left.

## Rules

- Work on `development`. Never commit or push to `main` directly: it changes only through a pull request.
- `kuldeep-portfolio/` is the private design handoff. Never commit it, change it or import from it. It exists only on Kuldeep's computer.
- After `git add`, run `scripts/pre-commit-check.sh`. It blocks `main`, the design folder, secrets and phone numbers.
- Every visible word and link comes from `src/content.json`. Use only facts that are in it, and never add details about an employer's work.
- The design is final. No new sections, icons, effects, UI kit or animation library. Ask before changing wording, colours, sizes or timing.
- TypeScript strict. One folder per component, with its CSS module.

## Decisions: do not change these back

The site differs from the reference design in three places, all asked for by Kuldeep:

1. **All text is 2px smaller.** On narrow phones the letter's fields stay at 16px on the screen, or an iPhone zooms in.
2. **The first screen fits the window,** so the name and the role show as soon as the site opens. The crane gets smaller on short windows.
3. **"Open Gmail" replaces "Open my email" on computers.** The old button is a `mailto:` link, which does nothing when no email app is set up. Phones keep it, and so do letters too long for a Gmail link.

The site has no backend. A message reaches Kuldeep only when the visitor presses Send in their own email.

## Deployment

Vercel is connected to the GitHub repository. A merge into `main` should update the live site, and a push to `development` should make a preview.

## Left for later

- [ ] Check that the site address is live: the page source should have `og:url`. If it is missing, `development` still has to be pushed or merged. Then test the link preview on LinkedIn and WhatsApp.
- [ ] Confirm that a merge into `main` starts a production deployment by itself.
- [ ] The **Email** link in the contact list is also a `mailto:` link, so it does nothing on a computer with no email app.
- [ ] AI Prompt Guardrail has no link. Add one in `src/content.json` when there is something to show.
- [ ] Not tested in Firefox or Safari.
- [ ] White text on the turned red sheets has a contrast of 4.2:1, and "Turn over" 4.0:1. The guideline is 4.5:1. The colours are from the design, so ask first.
- [ ] Phone menu labels are 13px, and about 11px on 320px wide phones. Put them back to 15px if they are hard to read.
- [ ] Idea, not decided: "Fold and send" delivers straight to the inbox through a form service. It needs a "Your email" field.
