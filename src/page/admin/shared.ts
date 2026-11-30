export const inputClasses =
  "box-border w-full bg-night border border-night-line rounded-xl px-4 py-3 text-[14.5px] text-night-text outline-none focus:border-accent focus:ring-[3px] focus:ring-accent/25";

export function formatSize(bytes: number): string {
  return bytes > 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.round(bytes / 1024)} KB`;
}

export function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
