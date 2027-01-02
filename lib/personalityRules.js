"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.personalityRules = void 0;
const LeaderScale_1 = require("@civ-clone/core-civilization/LeaderScale");
const Scales_1 = require("../Scales");
const byPlace_1 = require("./byPlace");
const AdvanceGrade_1 = require("../Rules/Player/AdvanceGrade");
const ArmySize_1 = require("../Rules/Player/ArmySize");
const AttackConfidence_1 = require("../Rules/Player/AttackConfidence");
const BuildWeight_1 = require("../Rules/Player/BuildWeight");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const Expansion_1 = require("../Rules/Player/Expansion");
const HomeGuard_1 = require("../Rules/Player/HomeGuard");
const LandCare_1 = require("../Rules/Player/LandCare");
const MarchCaution_1 = require("../Rules/Player/MarchCaution");
const MilitaryUnhappinessTolerance_1 = require("../Rules/Player/MilitaryUnhappinessTolerance");
const OverseasReach_1 = require("../Rules/Player/OverseasReach");
const OverseasSettlers_1 = require("../Rules/Player/OverseasSettlers");
const PollutionConcern_1 = require("../Rules/Player/PollutionConcern");
const ScienceBias_1 = require("../Rules/Player/ScienceBias");
const SeaAmbition_1 = require("../Rules/Player/SeaAmbition");
const WantedAdvances_1 = require("../Rules/Player/WantedAdvances");
const WarStrain_1 = require("../Rules/Player/WarStrain");
const playerPlace_1 = require("./playerPlace");
const Personality_1 = require("../Personality");
/**
 * How each leader's place on every scale shows in what a computer player does, for a game whose leaders have `Trait`s and
 *  no lists of their own. Civilization III's and IV's, which neither says how its own computer players weigh these.
 *  A game registers these, each with an id that starts with `idPrefix`, and calls `registerPersonalities` besides.
 */
const personalityRules = (idPrefix, { gradeOf, learningGradeOf = () => 0, isForScience, isImprovement, isMilitary, wantedAdvances, }, game) => {
    const own = game.extension(Personality_1.personalities), place = (0, byPlace_1.placeReader)(game.traits, undefined, own), id = (name) => `${idPrefix}:player/personality/${name}`, 
    // These two run the other way from what their rules ask; `0 -` so that the middle is 0, not −0.
    ideology = (player) => 0 - place(player, LeaderScale_1.MilitarismScale), peaceable = (player) => 0 - place(player, Scales_1.ArmyScale), tolerance = (player) => 0 - place(player, Scales_1.WarWearinessScale), mood = (player) => place(player, LeaderScale_1.AggressionScale), boldness = (player) => place(player, Scales_1.BoldnessScale), building = (player) => place(player, Scales_1.BuildingScale), learning = (player) => place(player, Scales_1.LearningScale), seafaring = (player) => place(player, Scales_1.SeafaringScale), settling = (player) => place(player, Scales_1.SettlingScale), 
    // Pollution goes by two scales at once, which one place can't stand for exactly: a player's own, or `null`.
    stewardship = (player) => (0, playerPlace_1.ownPlace)(player, Scales_1.StewardshipScale, own);
    return [
        new ScienceBias_1.default(id('science-bias'), new Effect_1.default((player) => learning(player))),
        new MilitaryUnhappinessTolerance_1.default(id('military-unhappiness-tolerance'), new Effect_1.default((player) => tolerance(player))),
        new WantedAdvances_1.default(id('wanted-advances'), new Effect_1.default(wantedAdvances)),
        new Expansion_1.default(id('expansion/settling'), new Effect_1.default((player) => (0, byPlace_1.default)(settling(player), 1 / 3, 1, 5 / 3))),
        new Expansion_1.default(id('expansion/ideology'), new Effect_1.default((player) => 6 / (6 - ideology(player)))),
        new BuildWeight_1.default(id('build-weight/building'), new Effect_1.default((player, item) => isImprovement(item)
            ? (building(player) + 3) / 3
            : isMilitary(item)
                ? (3 - building(player)) / 3
                : 1)),
        // Learning also shows in what cities build first: what makes science counts for twice as much to a scholarly leader,
        //  and half as much to one who cares little for it.
        new BuildWeight_1.default(id('build-weight/learning'), new Effect_1.default((player, item) => isForScience(item) ? (0, byPlace_1.default)(learning(player), 0.5, 1, 2) : 1)),
        new AdvanceGrade_1.default(id('advance-grade'), new Effect_1.default((player, AdvanceType) => gradeOf(AdvanceType, player))),
        new AdvanceGrade_1.default(id('advance-grade/learning'), new Effect_1.default((player, AdvanceType) => learning(player) * learningGradeOf(AdvanceType))),
        // War weariness: a leader placed above the middle of its scale has fewer attackers out at once, at its end one for
        //  each eight cities. Only one given a place of its own: by default it follows Militarism, and Militaristic leaders
        //  mind no more than which government suits them.
        new WarStrain_1.default(id('war-strain'), new Effect_1.default((player) => { var _a; return (0, byPlace_1.default)((_a = (0, playerPlace_1.ownPlace)(player, Scales_1.WarWearinessScale, own)) !== null && _a !== void 0 ? _a : 0, 0, 0, 8); })),
        // A leader who looks after the land keeps twice the workers improving it, and a careless one half as many.
        new LandCare_1.default(id('land-care'), new Effect_1.default((player) => (0, byPlace_1.default)(place(player, Scales_1.StewardshipScale), 0.5, 1, 2))),
        new AttackConfidence_1.default(id('attack-confidence'), new Effect_1.default((player) => (0, byPlace_1.default)(boldness(player), 0.9, 1, 1.25))),
        // A cautious leader marches only on the cities of a player it's a match for, and the rest on whoever is nearest.
        new MarchCaution_1.default(id('march-caution'), new Effect_1.default((player) => (0, byPlace_1.default)(boldness(player), 1, 0, 0))),
        // It also keeps half as many defenders again in its cities, and a bold one half as many, with the rest free to fight.
        new HomeGuard_1.default(id('home-guard'), new Effect_1.default((player) => (0, byPlace_1.default)(boldness(player), 1.5, 1, 0.5))),
        new ArmySize_1.default(id('army-size'), new Effect_1.default((player, rival) => rival === null
            ? (0, byPlace_1.default)(peaceable(player), 1, 1, 0.5)
            : (0, byPlace_1.default)(peaceable(player), 2, 1, 1))),
        new OverseasSettlers_1.default(id('overseas-settlers'), new Effect_1.default((player) => (0, byPlace_1.default)(seafaring(player), 0, 0, 0.5))),
        // Once home is full, a leader who stays ashore settles overseas from only a quarter of its cities; everyone else's
        //  go from them all.
        new OverseasReach_1.default(id('overseas-reach'), new Effect_1.default((player) => (0, byPlace_1.default)(seafaring(player), 0.25, 1, 1))),
        new SeaAmbition_1.default(id('sea-ambition'), new Effect_1.default((player) => (0, byPlace_1.default)(seafaring(player), 0.5, 1, 1.5))),
        new PollutionConcern_1.default(id('pollution-concern/stewardship'), new Effect_1.default((player) => {
            const placed = stewardship(player);
            return placed === null
                ? (0, byPlace_1.default)(ideology(player), 0.75, 1, 1.5)
                : (0, byPlace_1.default)(placed, 0.5625, 1, 1.875);
        })),
        new PollutionConcern_1.default(id('pollution-concern/mood'), new Effect_1.default((player) => stewardship(player) === null ? (0, byPlace_1.default)(mood(player), 1.25, 1, 0.75) : 1)),
    ];
};
exports.personalityRules = personalityRules;
exports.default = exports.personalityRules;
//# sourceMappingURL=personalityRules.js.map