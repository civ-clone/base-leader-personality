"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.splitScales = exports.StewardshipScale = exports.BoldnessScale = exports.SeafaringScale = exports.SettlingScale = exports.WarWearinessScale = exports.ArmyScale = exports.BuildingScale = exports.LearningScale = void 0;
const LeaderScale_1 = require("@civ-clone/core-civilization/LeaderScale");
const ScaleDefault_1 = require("./ScaleDefault");
// The scales a leader's behaviours each go by (civ-clone/web-renderer#2361), split out of the original three. Each
//  follows one of those until it is set apart, so a leader nobody has moved plays exactly as before. `0 -` turns a
//  scale round with the middle at 0, not -0.
/**
 * From caring little for science (-1) to scholarly (1): its science rate, how it grades each advance, and how soon its
 *  cities build what makes science. Which advances
 *  it wants at all is a list, which a rule set may keep on the traits it came from.
 */
class LearningScale extends LeaderScale_1.LeaderScale {
}
exports.LearningScale = LearningScale;
/** From favouring units (-1) to favouring city improvements (1) in what its cities build. */
class BuildingScale extends LeaderScale_1.LeaderScale {
}
exports.BuildingScale = BuildingScale;
/** From a small standing army (-1) to a large one (1). */
class ArmyScale extends LeaderScale_1.LeaderScale {
}
exports.ArmyScale = ArmyScale;
/**
 * From untroubled by units in the field (-1) to weary of them (1), under a government whose people mind. The
 *  original's Militaristic leaders are the weary ones, so it follows militarism as it is; a rule that asks how much a
 *  leader tolerates reads it turned round. A leader given a place of its own above the middle also has fewer attackers
 *  out at once (`WarStrain`).
 */
class WarWearinessScale extends LeaderScale_1.LeaderScale {
}
exports.WarWearinessScale = WarWearinessScale;
/** From keeping few Settlers to found cities (-1) to keeping many (1). A rule set may weigh Settlers by more than this. */
class SettlingScale extends LeaderScale_1.LeaderScale {
}
exports.SettlingScale = SettlingScale;
/** From staying ashore (-1) to taking to the sea (1): its ships, and how early it sends founders overseas. */
class SeafaringScale extends LeaderScale_1.LeaderScale {
}
exports.SeafaringScale = SeafaringScale;
/**
 * From doubting its own strength (-1) to trusting it (1), when it weighs up an attack or a parley, whose cities it marches
 *  on, and how many soldiers it keeps at home.
 */
class BoldnessScale extends LeaderScale_1.LeaderScale {
}
exports.BoldnessScale = BoldnessScale;
/** From careless of its land (-1) to a leader who keeps more workers on it, and is keen to clean up pollution (1). */
class StewardshipScale extends LeaderScale_1.LeaderScale {
}
exports.StewardshipScale = StewardshipScale;
/** The split scales, in the order a setup lists them. */
exports.splitScales = [
    LearningScale,
    BuildingScale,
    ArmyScale,
    WarWearinessScale,
    SettlingScale,
    SeafaringScale,
    BoldnessScale,
    StewardshipScale,
];
ScaleDefault_1.instance.register(new ScaleDefault_1.ScaleDefault(LearningScale, (at) => 0 - at(LeaderScale_1.MilitarismScale)), new ScaleDefault_1.ScaleDefault(BuildingScale, (at) => 0 - at(LeaderScale_1.MilitarismScale)), new ScaleDefault_1.ScaleDefault(ArmyScale, (at) => at(LeaderScale_1.MilitarismScale)), new ScaleDefault_1.ScaleDefault(WarWearinessScale, (at) => at(LeaderScale_1.MilitarismScale)), new ScaleDefault_1.ScaleDefault(SettlingScale, (at) => at(LeaderScale_1.DevelopmentScale)), new ScaleDefault_1.ScaleDefault(SeafaringScale, (at) => at(LeaderScale_1.DevelopmentScale)), new ScaleDefault_1.ScaleDefault(BoldnessScale, (at) => at(LeaderScale_1.AggressionScale)), 
// Two scales' worth, so only roughly where a leader stands: the rules that read it go by militarism and aggression
//  themselves until a player is given a place of their own here.
new ScaleDefault_1.ScaleDefault(StewardshipScale, (at) => (0 - at(LeaderScale_1.MilitarismScale) - at(LeaderScale_1.AggressionScale)) / 2));
//# sourceMappingURL=Scales.js.map