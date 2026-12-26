// Tracks one parcel's logical custody from an observed grasp through attachment to
// an observed release. A release claim with no observed grasp never marks stock
// delivered (BR-F019-01) — it is ignored outright rather than trusted. A grasped
// parcel is "carried": neither at its source nor in staging until release.
export type ParcelLocation = "source" | "carried" | "staging" | "misplaced";
export type Observation = Readonly<{ graspObserved: boolean; released: boolean; inStaging: boolean }>;
export type CustodyCounts = Readonly<{
  sourceUnits: number;
  carriedUnits: number;
  stagingUnits: number;
  misplacedUnits: number;
}>;

export class CustodyLedger {
  #location: ParcelLocation = "source";
  #delivered = false;

  get location(): ParcelLocation {
    return this.#location;
  }

  // One parcel's position transitions, folding in each new observation in sequence.
  observe(event: Observation): ParcelLocation {
    if (!event.graspObserved) return this.#location;
    if (event.released && event.inStaging && this.#delivered) throw new RangeError("DUPLICATE_DELIVERY");
    if (this.#location === "source") this.#location = "carried";
    if (event.released) {
      if (this.#location === "carried" && event.inStaging) {
        this.#location = "staging";
        this.#delivered = true;
      } else if (this.#location === "carried") {
        this.#location = "misplaced";
      }
    }
    return this.#location;
  }

  counts(): CustodyCounts {
    return {
      sourceUnits: this.#location === "source" ? 1 : 0,
      carriedUnits: this.#location === "carried" ? 1 : 0,
      stagingUnits: this.#location === "staging" ? 1 : 0,
      misplacedUnits: this.#location === "misplaced" ? 1 : 0,
    };
  }
}

export function totalUnits(c: CustodyCounts): number {
  return c.sourceUnits + c.carriedUnits + c.stagingUnits + c.misplacedUnits;
}
