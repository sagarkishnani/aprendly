export function whatsappWithText(whatsappHref: string, text: string): string {
  const url = new URL(whatsappHref);
  url.searchParams.set("text", text);
  return url.toString();
}
