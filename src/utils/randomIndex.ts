export function getRandomIndex<T>(list: readonly T[]): number {
    if(list.length === 0){
        throw new RangeError("The array is empty");
    }
    return Math.floor(Math.random() * list.length);
}