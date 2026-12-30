/* Keeps hyphenated words such as in-house on one line in headings */
export const keep = (t) => t.replace(/(\w)-(?=\w)/g, '$1\u2060-\u2060');
