"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pickByGrade = void 0;
// The original's weighted pick by a leader's grades (civd `ECONOMY.C` `reduce_attitude`, OpenCivOne `Segment_1ade.cs`
//  `F0_1ade_1584`): each item draws a whole number below 4 × its grade, and the first highest draw wins, starting from
//  -1. So a grade of 0 wins only if every other draw is 0 too, and an item graded below 0 never wins: the original's
//  draw for it comes out below nothing. Each item draws once, whatever its grade, so the random numbers used don't
//  depend on the grades. `null` if nothing can win: no items, or every one graded below 0.
const pickByGrade = (items, gradeOf, randomNumberGenerator) => {
    let best = -1, chosen = null;
    items.forEach((item, index) => {
        const grade = gradeOf(item, index), draw = Math.floor(randomNumberGenerator() * Math.max(0, grade) * 4);
        if (grade >= 0 && draw > best) {
            best = draw;
            chosen = item;
        }
    });
    return chosen;
};
exports.pickByGrade = pickByGrade;
exports.default = exports.pickByGrade;
//# sourceMappingURL=pickByGrade.js.map