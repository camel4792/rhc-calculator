`index.html` is the single original of the Cath Guide app (it began as the right heart cath calculator; keep the repository name so the address and home screen app keep working). Its Claude artifact copy is https://claude.ai/artifact/LStmSR1uSFGm1BrUEXuYmF. Andrew wants the two to always match.

For any change:
1. Pull `main` first, so edits made on GitHub are kept.
2. Edit `index.html`, test it, commit and push to `main`. GitHub Pages publishes from there.
3. Run `python3 build_artifact.py OUTPUT.html` and publish the output to the artifact URL above.

Never edit the artifact copy directly. If the artifact was changed elsewhere, bring that change into `index.html` first.

Andrew uses this as a home screen app on an iPhone with a Dynamic Island. iOS blurs a strip that reaches below `safe-area-inset-top`, so a bar pinned right at that inset looks blurry. In `display-mode:standalone` the title and tabs are fixed and only the tab panels scroll. Keep it that way. On his phone the blur reached about 25px below the inset, so the first text starts about 38px below it.

Structure: a main screen (`#home`) links to sections. `SEC` lists each section and its pages; pages are `#p-<id>` addresses. Page ids must not clash with calculator input ids (`rvs`, `pas`, `sao`...). Data lives in arrays: `WR` wires, `CT` catheters (`CK` marks diagnostic or guide), `MD` doses, `SC` drug scenarios, `VW` waveforms, `ST` stent limits.

Andrew wants: calculator and reference together under RHC calculator; wires with catheters; medications with the contrast limit; mechanical support as its own section; angiographic views as a simple reference, not interactive.

Every dose, size and cutoff needs a source, linked at the bottom of its page. Recheck the dose math against the drug labels after any change to `MD`.

`sw.js` (site only) keeps a copy for use without a signal; it always tries the network first. The main screen search builds its index from the headings and item names on the pages, so new content is found without extra work; `ALSO` adds nicknames. The view drawings come from a small 3D model in the script.

Step-by-step animations share `player`. Bifurcation techniques are in `BF` (parts in `P`, drawn about 10 units to a mm). Closure device animations are in `DV`: each device has parts and steps, and a step lists where each visible part sits. Check a change to a step against the device's instructions for use.

Every weight box has a kg/lb switch, shared across the app and back to kg on each opening. Add a new weight box to `WB`, build it with `WUB` and read it with `kgv`, which always gives kg. Saved studies hold kg. Height (`ht`, the only cm box) has a cm/in switch that works the same way; read inputs with `base` and set them with `put`, so saved studies always hold cm and kg.

Structural (`tavr`, `tsp`, `teer`, `laao`, `pfo`): valve tables are `S3`, `EV`, `NV` and Watchman sizes are `WM`; check them against the current instructions before changing them. The drawing at the top of the main screen is the coronary model turning through named views; it stops when hidden and with reduced motion.

Pages with tabs change by a left or right swipe. In the home screen app (`app`), page changes are not added to the browser history, on purpose: iOS holds a frozen snapshot over the page after its own back swipe, which felt like a one second freeze. The app does its own left edge swipe (first 32px) with `trail` and `back()`. In a browser, normal history is used; don't set `history.scrollRestoration` to manual, which can make iOS hold the snapshot longer. Going back must land the menu where it was.

Quiz (`quiz`; it must not be called pimp mode): written questions are in `QA` as topic, question, answer, page id, and the question’s first wording (its progress key, so never change that part). Write a question as `the setup || what is being asked`. Andrew found short stems unclear: set the scene, spell out abbreviations, and ask for everything the answer gives. Picture and angle questions are read off the pages, so they follow changes there; `TRC` and `ANG` hold their setups by page heading. When a fact changes on a page, change its `QA` answer too. Progress is in `localStorage['cath-quiz']`, keyed by the question text.

Glossary terms are in `GL`: term, other names, meaning, kind (`GK`), page id or blank. They show up last in the main search. The letter bar (`ga`) sits outside the page panel so it stays fixed. Update the count on the menu tile when adding terms. Write definitions in formal clinical language, as in a cardiology text; Andrew asked for this. Keep them short.

The name on the main screen is Cath Guide, drawn as outlines (`#wm`, the Outfit typeface, light and bold) above a guidewire with a J-tip. The `h1` still holds the name for screen readers.

Menu cards all look the same. The calculator is called RHC calculator and comes first, but in the same style as the rest; the quiz goes last.
