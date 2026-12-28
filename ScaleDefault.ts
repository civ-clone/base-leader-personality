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
export class ScaleDefault {
  private _from: (at: PlaceReader) => number;
  private _scale: typeof LeaderScale;

  constructor(
    ScaleType: typeof LeaderScale,
    from: (at: PlaceReader) => number
  ) {
    this._from = from;
    this._scale = ScaleType;
  }

  /** The default, kept within -1 to 1. */
  from(at: PlaceReader): number {
    return Math.max(-1, Math.min(1, this._from(at)));
  }

  scale(): typeof LeaderScale {
    return this._scale;
  }
}

export interface IScaleDefaultRegistry extends IEntityRegistry<ScaleDefault> {
  defaultOf(ScaleType: typeof LeaderScale): ScaleDefault | null;
  scales(): (typeof LeaderScale)[];
}

/**
 * The scales that follow others by default. A package that brings such a scale registers its default as it's imported,
 *  beside the scale's class. These are about the classes, not a game: nothing here is saved.
 */
export class ScaleDefaultRegistry
  extends EntityRegistry<ScaleDefault>
  implements IScaleDefaultRegistry
{
  constructor() {
    super(ScaleDefault);
  }

  /** `ScaleType`'s default, the last registered for it, or `null` for a scale that follows nothing. */
  defaultOf(ScaleType: typeof LeaderScale): ScaleDefault | null {
    return (
      this.filter(
        (scaleDefault: ScaleDefault): boolean =>
          scaleDefault.scale() === ScaleType
      ).pop() ?? null
    );
  }

  /** Every scale with a default here, each once, in the order they were registered. */
  scales(): (typeof LeaderScale)[] {
    return [
      ...new Set(
        this.entries().map((scaleDefault: ScaleDefault) => scaleDefault.scale())
      ),
    ];
  }
}

export const instance: ScaleDefaultRegistry = new ScaleDefaultRegistry();

export default ScaleDefault;
