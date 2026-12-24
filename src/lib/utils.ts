/**
 * Minimal class-name joiner for design-system primitives.
 * Filters falsy values so variant maps can be composed inline:
 * `cx(base, variantStyles[variant], className)`.
 */
export function cx(
  ...inputs: Array<string | false | null | undefined>
): string {
  return inputs.filter(Boolean).join(' ');
}
