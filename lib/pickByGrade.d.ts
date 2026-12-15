export declare const pickByGrade: <Item>(
  items: Item[],
  gradeOf: (item: Item, index: number) => number,
  randomNumberGenerator: () => number
) => Item | null;
export default pickByGrade;
