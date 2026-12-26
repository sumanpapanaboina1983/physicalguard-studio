// Drafting, validating and previewing a policy rule never touches the published
// head: only an explicit publication, owned by D04-F06 and deliberately out of
// scope here, can move it. A preview or observation has no power to bind a
// control or approve a request — it only reports what would change. An invalid
// draft (missing scope, empty action, or an unknown control reference —
// BR-F035-01) is never persisted by save(), so cancel() always restores the last
// genuinely valid persisted draft, never a half-finished edit.
export type PolicyAction = "retrieve" | "store" | "none";
export type DraftRule = Readonly<{ site: string; action: PolicyAction; requiredControl: string }>;
export type Diagnostic = "valid" | "site" | "action" | "control";
export type ValidationResult = Readonly<{
  diagnostic: Diagnostic;
  publishable: boolean;
  field: "site" | "action" | "requiredControl" | null;
}>;

const KNOWN_CONTROLS = new Set(["CTRL-01", "CTRL-02", "CTRL-03"]);

export function validateDraft(rule: DraftRule): ValidationResult {
  if (rule.site === "none" || rule.site === "") return { diagnostic: "site", publishable: false, field: "site" };
  if (rule.action === "none") return { diagnostic: "action", publishable: false, field: "action" };
  if (!KNOWN_CONTROLS.has(rule.requiredControl)) return { diagnostic: "control", publishable: false, field: "requiredControl" };
  return { diagnostic: "valid", publishable: true, field: null };
}

export type DraftRecord = Readonly<{ draftId: string; rule: DraftRule; baseVersion: number; author: string; editedAt: number }>;

export class RuleEditor {
  #publishedVersion = 1;
  #publishedRules: readonly DraftRule[] = [];
  #draft: DraftRecord | null = null;
  #lastPersisted: DraftRecord | null = null;
  #nextDraftId = 1;

  publishedVersion(): number {
    return this.#publishedVersion;
  }

  // Replaces the editable draft in place; validity is always computed but never
  // used to auto-save or auto-publish anything.
  edit(rule: DraftRule, author: string, now: number): Readonly<{ draft: DraftRecord; validation: ValidationResult }> {
    const draft: DraftRecord = {
      draftId: this.#draft?.draftId ?? `D-${this.#nextDraftId++}`,
      rule,
      baseVersion: this.#publishedVersion,
      author,
      editedAt: now,
    };
    this.#draft = draft;
    return { draft, validation: validateDraft(rule) };
  }

  // Only a draft clear of every field diagnostic is ever persisted; an invalid
  // attempt leaves the last persisted draft (and the published head) untouched.
  save(): Readonly<{ saved: boolean; validation: ValidationResult }> {
    if (!this.#draft) throw new RangeError("NO_DRAFT");
    const validation = validateDraft(this.#draft.rule);
    if (!validation.publishable) return { saved: false, validation };
    this.#lastPersisted = this.#draft;
    return { saved: true, validation };
  }

  // Restores the last PERSISTED draft, discarding any unsaved edit; the published
  // head is never part of what cancel touches.
  cancel(): DraftRecord | null {
    this.#draft = this.#lastPersisted;
    return this.#draft;
  }

  // Compares the draft's effective outcome against the currently published rules
  // for one test input, without writing to either side.
  preview(testInput: Readonly<{ site: string; action: PolicyAction }>): Readonly<{ changedOutcome: boolean; before: string; after: string }> {
    const before = this.#evaluate(this.#publishedRules, testInput);
    const after = this.#draft ? this.#evaluate([this.#draft.rule, ...this.#publishedRules], testInput) : before;
    return { changedOutcome: before !== after, before, after };
  }

  #evaluate(rules: readonly DraftRule[], input: Readonly<{ site: string; action: PolicyAction }>): string {
    const matching = rules.find((r) => r.site === input.site && r.action === input.action && validateDraft(r).publishable);
    return matching ? "blocked" : "allow";
  }
}
