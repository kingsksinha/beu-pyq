/** Preserve the original question for scoring. Odd tokens are untouched math spans. */
export function splitMathText(text: string, question = false): string[] {
  const parts = text.split(/(\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$|\\\([\s\S]*?\\\)|\$[^$\n]+?\$)/g);
  const prose = parts.filter((_, index) => index % 2 === 0).join(' ');
  // Only treat labels as a list when a matching pair occurs outside equations.
  const lists = [
    { first: /(?:^|[\s>:])\(?i\)/i, second: /\bii\)/i, labels: /(^|[\s:])(\(?(?:i{1,3}|iv|vi{0,3}|ix|x)\))(?=\s|$)/gi },
    { first: /(?:^|[\s>:])\(?a\)/i, second: /\bb\)/i, labels: /(^|[\s:])(\(?[a-h]\))(?=\s|$)/gi },
    { first: /(?:^|[\s>:])\(1\)/, second: /\(2\)/, labels: /(^|[\s:])(\([1-9]\))(?=\s|$)/g }
  ].filter(list => question && list.first.test(prose) && list.second.test(prose));

  return parts.map((part, index) => {
    if (index % 2) return part;
    let plain = part.replace(/<br\s*\/?>/gi, '\n');
    if (!question) return plain;
    for (const list of lists) {
      plain = plain.replace(list.labels, '$1\n$2');
    }
    // A follow-up prompt often has no part number.
    plain = plain.replace(/\?[ \t]+(?=[A-Z])/g, '?\n')
      .replace(/\.[ \t]+(?=(?:Explain|Describe|Derive|Calculate|Discuss|Find|Evaluate|Determine|State|Show|Prove|Draw|Write|Define|Give|What|How|Why|Compare|Distinguish|Mention|Obtain|Also)\b)/g, '.\n')
      .replace(/[ \t]*\n[ \t]*/g, '\n').replace(/\n{2,}/g, '\n');
    return index === 0 ? plain.trimStart() : plain;
  });
}
