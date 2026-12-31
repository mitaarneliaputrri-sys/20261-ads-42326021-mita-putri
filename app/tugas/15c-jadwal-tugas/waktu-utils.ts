export function buatDebounce(
  aksi: (kataKunci: string) => void,
  jedaMs: number
): (kataKunci: string) => void {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  return (kataKunci: string) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      aksi(kataKunci);
    }, jedaMs);
  };
}