export default function (x: number): number {
    return 1 / (1 + Math.exp(-x));
}// /sigmoid