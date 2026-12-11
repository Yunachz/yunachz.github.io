/**
 * Exactly one Skills card stays open. A requested id (hover, focus, tap) wins when it
 * exists; otherwise the current selection stays; otherwise the first card opens.
 */
export function resolveSkillSelection(
  currentId: string | null | undefined,
  requestedId: string | null | undefined,
  ids: readonly string[],
): string | null {
  if (requestedId && ids.includes(requestedId)) return requestedId;
  if (currentId && ids.includes(currentId)) return currentId;
  return ids[0] ?? null;
}
