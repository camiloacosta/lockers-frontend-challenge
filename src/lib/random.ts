export function randomCodeNumber(length: number) {
  return Math.floor(Math.random() * 10 ** length)
    .toString()
    .padStart(length, "0")
}
