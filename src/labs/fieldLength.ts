/** Physical lengths available in Experiments, in metres. */
export const FIELD_LENGTHS = [100, 80, 60] as const;
export type FieldLength = typeof FIELD_LENGTHS[number];
export const isFieldLength = (value: unknown): value is FieldLength => FIELD_LENGTHS.some(n => n === value);
/**
 * The field everyone plays on unless they pick another in Experiments (Leon, 10 Dec 2026:
 * 60m by default for more scoring; it was 80m from 7 Dec, 100m before that). Stored settings
 * leave the default out, so a browser that never chose a length moves to 60m, and an explicit
 * 100m or 80m still in storage stays. The marked lines scale with the field (lineM in
 * src/match/core/field.ts), so 60m still reads as a whole field and 40/20s still happen.
 */
export const DEFAULT_FIELD_LENGTH: FieldLength = 60;

/** Keep normal worker names intact; workers on another length freeze the page's choice. */
export function fieldWorkerName(name: string, length: FieldLength): string {
  return length === DEFAULT_FIELD_LENGTH ? name : `${name}--field-${length}`;
}
export function fieldFromWorkerName(name: unknown): FieldLength {
  if (typeof name !== 'string') return DEFAULT_FIELD_LENGTH;
  const match = /^match-(?:skip|background|replay|art)--field-(100|80|60)$/.exec(name);
  return match ? Number(match[1]) as FieldLength : DEFAULT_FIELD_LENGTH;
}
