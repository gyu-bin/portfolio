export type ParsedCopy = {
  headline: string;
  subheadline: string;
  cta: string;
};

export function parseCopy(text: string): ParsedCopy {
  const headline =
    text.match(/메인\s*헤드라인\s*[:：]\s*(.+)/)?.[1]?.trim() ?? "";
  const subheadline =
    text.match(/서브\s*헤드라인\s*[:：]\s*(.+)/)?.[1]?.trim() ?? "";
  const cta =
    text.match(/버튼\s*문구\s*[:：]\s*(.+)/)?.[1]?.trim() ?? "";

  return { headline, subheadline, cta };
}

export function hasAnyCopy(copy: ParsedCopy): boolean {
  return !!(copy.headline || copy.subheadline || copy.cta);
}
