/**
 * Groups words that contain the same characters in different orders.
 *
 * Sorting each word takes O(k log k), so the total complexity is
 * O(n * k log k), where n is the number of words and k is the maximum
 * word length.
 *
 * Empty input returns an empty list. Words without an anagram remain in
 * their own one-word group, including words with different lengths.
 */
export function groupAnagrams(words: readonly string[]): string[][] {
  const groups = new Map<string, string[]>();

  for (const word of words) {
    const key = word.split("").sort().join("");
    const group = groups.get(key);

    if (group) {
      group.push(word);
    } else {
      groups.set(key, [word]);
    }
  }

  return Array.from(groups.values());
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat","lame","leam"])); 
