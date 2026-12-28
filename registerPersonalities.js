"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerPersonalities = void 0;
const Personality_1 = require("./Personality");
/**
 * Lets `game` save and load its players' own personalities: a set of rules whose leaders have them calls it as it
 *  registers, however many times. Importing this package registers nothing.
 */
const registerPersonalities = (game) => game.classes.register(Personality_1.default);
exports.registerPersonalities = registerPersonalities;
exports.default = exports.registerPersonalities;
//# sourceMappingURL=registerPersonalities.js.map