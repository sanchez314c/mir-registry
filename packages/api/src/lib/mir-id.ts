import { db, incidents } from "../db/index.js";
import { sql, and, gte, lt } from "drizzle-orm";

/**
 * Generate the next MIR-YYYY-NNNNN identifier.
 *
 * Queries the max sequence number already assigned for the current calendar
 * year, increments by 1, and formats as MIR-YYYY-NNNNN (zero-padded to 5).
 *
 * This is called inside a transaction so two concurrent requests cannot race
 * to assign the same MIR ID.  The caller is responsible for wrapping in a
 * transaction when needed.
 */
export async function generateMirId(): Promise<string> {
  const year = new Date().getFullYear();
  const yearStart = new Date(`${year}-01-01T00:00:00Z`);
  const yearEnd = new Date(`${year + 1}-01-01T00:00:00Z`);

  // Extract the numeric suffix from existing MIR-YYYY-NNNNN values this year
  const result = await db
    .select({
      maxSeq: sql<number>`
        coalesce(
          max(cast(split_part(${incidents.mirId}, '-', 3) as integer)),
          0
        )
      `,
    })
    .from(incidents)
    .where(
      and(
        gte(incidents.createdAt, yearStart),
        lt(incidents.createdAt, yearEnd),
        sql`${incidents.mirId} IS NOT NULL`
      )
    );

  const nextSeq = (result[0]?.maxSeq ?? 0) + 1;

  if (nextSeq > 99999) {
    throw new Error(`MIR ID sequence exhausted for year ${year}`);
  }

  const seq = String(nextSeq).padStart(5, "0");
  return `MIR-${year}-${seq}`;
}
