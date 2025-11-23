export const hasValue = <T>(entity: T | null | undefined): entity is T => {
  return entity !== null && entity !== undefined
}
