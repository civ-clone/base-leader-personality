import { expect } from 'chai';
import pickByGrade from '../lib/pickByGrade';

const sequence = (...values: number[]): (() => number) => {
  let index = 0;

  return (): number => values[index++ % values.length];
};

describe('pickByGrade', (): void => {
  it('picks the highest draw, the first of equal ones', (): void => {
    // draws: 0.5 * 2 * 4 = 4, 0.25 * 4 * 4 = 4, 0.9 * 1 * 4 = 3
    expect(
      pickByGrade(
        ['a', 'b', 'c'],
        (item) => ({ a: 2, b: 4, c: 1 }[item]!),
        sequence(0.5, 0.25, 0.9)
      )
    ).to.equal('a');
    // draws: 0.1 * 2 * 4 = 0, 0.5 * 4 * 4 = 8, 0.9 * 1 * 4 = 3
    expect(
      pickByGrade(
        ['a', 'b', 'c'],
        (item) => ({ a: 2, b: 4, c: 1 }[item]!),
        sequence(0.1, 0.5, 0.9)
      )
    ).to.equal('b');
  });

  it('lets a grade of 0 win only when every other draw is 0 too', (): void => {
    expect(
      pickByGrade(
        ['a', 'b'],
        (item) => (item === 'a' ? 0 : 1),
        sequence(0.5, 0.1)
      )
    ).to.equal('a');
    expect(
      pickByGrade(
        ['a', 'b'],
        (item) => (item === 'a' ? 0 : 1),
        sequence(0.5, 0.5)
      )
    ).to.equal('b');
  });

  it('never picks an item graded below 0', (): void => {
    expect(
      pickByGrade(
        ['a', 'b'],
        (item) => (item === 'a' ? -3 : 0),
        sequence(0.9, 0)
      )
    ).to.equal('b');
    expect(pickByGrade(['a', 'b'], () => -1, sequence(0.9))).to.equal(null);
  });

  it('gives null for no items', (): void => {
    expect(pickByGrade([], () => 1, sequence(0.5))).to.equal(null);
  });

  it('passes each item and its index to gradeOf', (): void => {
    const seen: [string, number][] = [];

    pickByGrade(
      ['a', 'b'],
      (item: string, index: number): number => {
        seen.push([item, index]);

        return 1;
      },
      sequence(0.5)
    );

    expect(seen).to.deep.equal([
      ['a', 0],
      ['b', 1],
    ]);
  });

  it('draws once per item, whatever its grade', (): void => {
    let draws = 0;

    pickByGrade(
      ['a', 'b', 'c'],
      (item) => ({ a: -2, b: 0, c: 3 }[item]!),
      (): number => {
        draws++;

        return 0.5;
      }
    );

    expect(draws).to.equal(3);
  });
});
