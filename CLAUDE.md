`index.html` is the single original of the Cath lab app (it began as the right heart cath calculator; keep the repository name so the address and home screen app keep working). Its Claude artifact copy is https://claude.ai/artifact/LStmSR1uSFGm1BrUEXuYmF. Andrew wants the two to always match.

For any change:
1. Pull `main` first, so edits made on GitHub are kept.
2. Edit `index.html`, test it, commit and push to `main`. GitHub Pages publishes from there.
3. Run `python3 build_artifact.py OUTPUT.html` and publish the output to the artifact URL above.

Never edit the artifact copy directly. If the artifact was changed elsewhere, bring that change into `index.html` first.

Andrew uses this as a home screen app on an iPhone with a Dynamic Island. iOS blurs a strip that reaches below `safe-area-inset-top`, so a bar pinned right at that inset looks blurry. In `display-mode:standalone` the title and tabs are fixed and only the tab panels scroll. Keep it that way. On his phone the blur reached about 25px below the inset, so the first text starts about 38px below it.

Tabs: Calculator, Wires (data in `WR`), Catheters (data and drawings in `CT`), Reference. Every wire and catheter fact needs a source; the sources are listed at the bottom of each tab.
