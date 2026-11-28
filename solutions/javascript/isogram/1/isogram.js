//
// This is only a SKELETON file for the 'Isogram' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const isIsogram = (sentence) => {
  const normalizeSentence = sentence.toLowerCase().replace(/[\s-]+/g, "")
  const uniqueLetters = new Set(normalizeSentence)
  return uniqueLetters.size === normalizeSentence.length
};