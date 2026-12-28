import {
  EntityRegistry,
  IEntityRegistry,
} from '@civ-clone/core-registry/EntityRegistry';
import LeaderScale from '@civ-clone/core-civilization/LeaderScale';
/** Reads where somebody stands on another scale, for a default to follow. */
export type PlaceReader = (ScaleType: typeof LeaderScale) => number;
/**
 * Where somebody stands on `scale()` when nothing says: worked out from where they stand on other scales, so that a
 *  scale split out of an older one follows it until it is set apart. `from(at)` is given a reader for those.
 */
export declare class ScaleDefault {
  private _from;
  private _scale;
  constructor(ScaleType: typeof LeaderScale, from: (at: PlaceReader) => number);
  /** The default, kept within -1 to 1. */
  from(at: PlaceReader): number;
  scale(): typeof LeaderScale;
}
export interface IScaleDefaultRegistry extends IEntityRegistry<ScaleDefault> {
  defaultOf(ScaleType: typeof LeaderScale): ScaleDefault | null;
  scales(): (typeof LeaderScale)[];
}
/**
 * The scales that follow others by default. A package that brings such a scale registers its default as it's imported,
 *  beside the scale's class. These are about the classes, not a game: nothing here is saved.
 */
export declare class ScaleDefaultRegistry
  extends EntityRegistry<ScaleDefault>
  implements IScaleDefaultRegistry
{
  constructor();
  /** `ScaleType`'s default, the last registered for it, or `null` for a scale that follows nothing. */
  defaultOf(ScaleType: typeof LeaderScale): ScaleDefault | null;
  /** Every scale with a default here, each once, in the order they were registered. */
  scales(): (typeof LeaderScale)[];
}
export declare const instance: ScaleDefaultRegistry;
export default ScaleDefault;
