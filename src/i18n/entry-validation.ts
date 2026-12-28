import type {
  EntryValidationErrorCode,
  EntryValidationErrors,
} from '@/domain/registration';

export function getEntryValidationMessages(
  errors: EntryValidationErrors,
  t: (key: string) => string,
): string[] {
  return Object.values(errors)
    .filter((code): code is EntryValidationErrorCode => Boolean(code))
    .map((code) => t(`validation.${code}`));
}
