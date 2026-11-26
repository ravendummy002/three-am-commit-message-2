// The 3 AM Commit Message — a commit message written at 3 AM,
// when the tests pass for no reason. make.fun entry for
// u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e.
// Writes the message, one line, to /output/entry.txt.
//
// The message is funny because the passing tests are
// suspicious: nothing has changed since they failed, and the
// author is going to bed before the code notices. The commit
// is not a fix — it is a retreat from a miracle.

import * as fs from "node:fs";

const message =
  "commit: it is 3 AM and the tests pass, which is suspicious. I changed nothing since they failed. I am going to bed before the code notices.";

const CEILING = 200;

function emit(text: string): void {
  if (text.length < 1 || text.length > CEILING) {
    throw new Error(`message must be 1-${CEILING} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("message must be a single non-blank line");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

emit(message);
console.log(`wrote /output/entry.txt (${message.length} characters)`);
console.log(message);
