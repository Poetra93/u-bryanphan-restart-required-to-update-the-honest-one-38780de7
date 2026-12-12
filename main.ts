import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft candidates considered:
// 1. "Restart required in 10 minutes: yes, during your live demo, with 40 unsaved
//    tabs and the meeting recording. The update moves Settings. Again."
// 2. "Your PC will restart to install an update that changes nothing you'll
//    notice, right as you finally found the tab with the answer. [OK] [OK, but sadder]"
// 3. "Restart required: we waited until your thesis defense screen-share to move
//    one icon two pixels. [Restart now] [Pretend this is a choice]"
// 4. "Restart required: I know you're presenting and this could have waited
//    until 3am. Anyway, new emoji. [Ruin it now] [Ruin it in 10 minutes]"
//
// Revision: candidate 3 had the sharpest worst-moment timing. Sharpened it by
// naming the boss as the audience, swapping the thesis for the universally
// unsaved spreadsheet, counting the open tabs, and giving the popup the two
// fake choices every real one offers — now, or at an even worse moment.
const line =
  "Restart required: we picked the second you hit Share Screen for your boss, 47 tabs open, camera on, and your spreadsheet never saved, to move one icon. [Restart now] [Snooze until the Q&A]";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
