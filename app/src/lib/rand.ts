export function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}
export function randi(min: number, max: number) {
  return Math.floor(rand(min, max + 1));
}