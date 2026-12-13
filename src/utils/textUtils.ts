export function preventWidows(text: string): string {
  if (!text) return text;
  const words = text.trim().split(/\s+/);
  if (words.length <= 2) return words.join("\u00a0");
  const lastTwo = words.slice(-2).join("\u00a0");
  return words.slice(0, -2).join(" ") + " " + lastTwo;
}

export function groupWordsMinTwo(text: string): string[] {
  if (!text) return [];
  const words = text.trim().split(/\s+/);
  if (words.length <= 3) {
    return [words.join("\u00a0")];
  }
  const groups: string[] = [];
  let i = 0;
  while (i < words.length) {
    const remaining = words.length - i;
    if (remaining === 3) {
      groups.push(words.slice(i, i + 3).join("\u00a0"));
      break;
    } else if (remaining >= 4 || remaining === 2) {
      groups.push(words.slice(i, i + 2).join("\u00a0"));
      i += 2;
    } else {
      if (groups.length > 0) {
        groups[groups.length - 1] += "\u00a0" + words[i];
      } else {
        groups.push(words[i]);
      }
      i++;
    }
  }
  return groups;
}
