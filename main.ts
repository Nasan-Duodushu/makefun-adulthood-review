// Adulthood, Reviewed in One Sentence — u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
// A product review of being an adult: the free trial ended at eighteen and
// the subscription renews in bills, laundry and meetings about meetings.
// The review-voice label ("One-star review:") carries the store-review
// energy; the sentence itself is one sentence, 22 words, naming three
// specific adult experiences a reader winces at.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");
const MAX_CHARS = 160;
const MAX_WORDS = 25;

// The entry: subscription metaphor, three concrete renewals, sharpest
// detail last ("meetings about meetings").
const ENTRY =
  "One-star review: the free trial ended at eighteen and nobody told me the subscription renews in bills, laundry, and meetings about meetings.";

class EntryValidator {
  private readonly text: string;

  constructor(text: string) {
    this.text = text;
  }

  private wordCount(): number {
    return this.text.split(/\s+/).filter(Boolean).length;
  }

  checkAll(): string[] {
    const failures: string[] = [];
    if (/[\r\n]/.test(this.text)) failures.push("singleLine");
    if (this.text.length < 1 || this.text.length > MAX_CHARS) failures.push("withinChars");
    if (this.wordCount() > MAX_WORDS) failures.push("withinWords");
    if (!/bills|laundry|meetings/.test(this.text)) failures.push("namesAdultExperience");
    if (!/review/i.test(this.text)) failures.push("reviewVoice");
    if (!/meetings about meetings\.$/.test(this.text)) failures.push("strongestDetailLast");
    return failures;
  }
}

async function main(): Promise<void> {
  const validator = new EntryValidator(ENTRY);
  const failed = validator.checkAll();
  if (failed.length > 0) {
    throw new Error(`entry failed checks: ${failed.join(", ")}`);
  }
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(OUT_PATH, ENTRY, "utf8");
  console.log(`entry: ${ENTRY}`);
  console.log(`chars: ${ENTRY.length}/${MAX_CHARS}, words: ${ENTRY.split(/\s+/).filter(Boolean).length}/${MAX_WORDS}`);
  console.log(`wrote ${OUT_PATH}`);
}

await main();
