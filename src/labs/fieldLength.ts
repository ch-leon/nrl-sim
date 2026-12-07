/** Physical lengths available in Experiments, in metres. */
export const FIELD_LENGTHS = [100, 80, 60] as const;
export type FieldLength = typeof FIELD_LENGTHS[number];
export const isFieldLength = (value: unknown): value is FieldLength => FIELD_LENGTHS.some(n => n === value);
/**
 * The field everyone plays on unless they pick another in Experiments (Leon, 7 Dec 2026:
 * 80m by default; it was 100m). Stored settings leave the default out, so a browser that
 * never chose a length (the old 100m default) moves to 80m, and an explicit 100m or 60m stays.
 */
export const DEFAULT_FIELD_LENGTH: FieldLength = 80;

/** Keep normal worker names intact; workers on another length freeze the page's choice. */
export function fieldWorkerName(name: string, length: FieldLength): string {
  return length === DEFAULT_FIELD_LENGTH ? name : `${name}--field-${length}`;
}
export function fieldFromWorkerName(name: unknown): FieldLength {
  if (typeof name !== 'string') return DEFAULT_FIELD_LENGTH;
  const match = /^match-(?:skip|background|replay|art)--field-(100|80|60)$/.exec(name);
  return match ? Number(match[1]) as FieldLength : DEFAULT_FIELD_LENGTH;
}
