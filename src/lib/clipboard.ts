/**
 * Copies a text to the clipboard in the browser. Shared by the public copy buttons (e-mail
 * address, inquiry template) and the admin area.
 */

/**
 * Fallback for browsers without the Clipboard API or outside a secure context: copies through
 * a hidden textarea. Returns false when the browser refuses.
 */
function copyWithTextarea(value: string): boolean {
  const area = document.createElement("textarea");
  area.value = value;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.top = "0";
  area.style.left = "-9999px";
  area.style.opacity = "0";
  const active = document.activeElement as HTMLElement | null;
  document.body.appendChild(area);
  area.select();
  area.setSelectionRange(0, value.length);
  let done = false;
  try {
    done = document.execCommand("copy");
  } catch {
    done = false;
  }
  area.remove();
  active?.focus();
  return done;
}

/** Copies `value`; resolves to false when neither the Clipboard API nor the fallback works. */
export async function copyText(value: string): Promise<boolean> {
  if (navigator.clipboard?.writeText && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Permission refused or document not focused: try the old way.
    }
  }
  return copyWithTextarea(value);
}
