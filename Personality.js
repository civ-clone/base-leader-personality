"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.personalities = exports.PersonalityRegistry = exports.Personality = void 0;
const DataObject_1 = require("@civ-clone/core-data-object/DataObject");
const EntityRegistry_1 = require("@civ-clone/core-registry/EntityRegistry");
const Extension_1 = require("@civ-clone/core-game/Extension");
const isPlace = (value) => typeof value === 'number' && value >= -1 && value <= 1;
/**
 * Where one player stands on the leader scales, when that isn't where their leader's traits put them: a leader built
 *  for one game, or an adviser playing somebody else's seat. A scale it doesn't name is still read from the leader.
 *
 * Places are kept by the scale's class name, which is what a save carries, so a scale's class needs a name no other
 *  scale has.
 */
class Personality extends DataObject_1.DataObject {
    constructor(player) {
        super();
        this._places = {};
        this._player = player;
        this.addKey('places', 'player');
    }
    /** Stops naming `ScaleType`, so that the player's leader says where they stand on it again. */
    clear(ScaleType) {
        delete this._places[(0, DataObject_1.typeNameOf)(ScaleType)];
    }
    /** The player's own place on `ScaleType`, or `null` where their leader's traits say. */
    place(ScaleType) {
        const place = this._places[(0, DataObject_1.typeNameOf)(ScaleType)];
        // Checked on the way out as on the way in: a loaded save's places come straight from the file.
        return isPlace(place) ? place : null;
    }
    /** Every place named, by the scale's class name. */
    places() {
        return { ...this._places };
    }
    player() {
        return this._player;
    }
    /** Puts the player at `value` on `ScaleType`: from -1 to 1, as a trait's place is. */
    setPlace(ScaleType, value) {
        if (!isPlace(value)) {
            throw new RangeError(`A place on ${(0, DataObject_1.typeNameOf)(ScaleType)} must be from -1 to 1, not ${value}.`);
        }
        // `+ 0` as -0 is no place of its own.
        this._places[(0, DataObject_1.typeNameOf)(ScaleType)] = value + 0;
    }
}
exports.Personality = Personality;
class PersonalityRegistry extends EntityRegistry_1.EntityRegistry {
    constructor() {
        super(Personality);
        this._byPlayer = this.index((personality) => personality.player());
    }
    /** The player's own personality, if they have one: reading never makes one. */
    getByPlayer(player) {
        var _a;
        return (_a = this._byPlayer.get(player)[0]) !== null && _a !== void 0 ? _a : null;
    }
    /** The player's own personality, made the first time it's asked for: only to set a place in, as one made is saved. */
    forPlayer(player) {
        const existing = this.getByPlayer(player);
        if (existing !== null) {
            return existing;
        }
        const personality = new Personality(player);
        this.register(personality);
        return personality;
    }
}
exports.PersonalityRegistry = PersonalityRegistry;
/** The players' own personalities, saved with the game. A game whose players all follow their leaders holds none. */
exports.personalities = (0, Extension_1.defineExtension)('base-leader-personality:personalities', {
    create: () => new PersonalityRegistry(),
    disposition: 'state',
});
exports.default = Personality;
//# sourceMappingURL=Personality.js.map