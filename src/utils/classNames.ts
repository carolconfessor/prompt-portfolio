/**
 * Combines multiple class names into a single string
 * Filters out falsy values (undefined, null, false, '')
 */
export function classNames(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
