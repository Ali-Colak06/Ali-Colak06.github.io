export function nonBlank(value: string | undefined): true | string {
  return value === undefined || value.trim().length > 0
    ? true
    : 'Must not be blank.';
}

export function projectSlug(value: string | undefined): true | string {
  return value !== undefined && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
    ? true
    : 'Use only lowercase English letters, numbers and single hyphens.';
}
