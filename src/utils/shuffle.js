export function shuffle(array) {
  const copyArr = [...array]
  for (let i = copyArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copyArr[i], copyArr[j]] = [copyArr[j], copyArr[i]]
  }
  return copyArr
}