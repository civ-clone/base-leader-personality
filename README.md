# base-leader-personality

What a leader's personality makes a computer player do, as `Rule`s keyed on the leader's traits.

Each rule type is one generic concern, such as how keen a leader is to found cities (`Expansion`) or how readily it
picks a fight (`AttackConfidence`). A ruleset registers rules of these types with `leaderHas(traitRegistry, TraitType)`
as a criterion, one for each trait that changes the value, and an AI reads them through `sum`, `product` or `union`,
which say how the rules for a leader's several traits combine and what nothing matching comes to. A new trait needs
only its own rules, and no change to the AI.

| Rule                           | Arguments                | Combines  | With no match |
| ------------------------------ | ------------------------ | --------- | ------------- |
| `AdvanceGrade`                 | `Player`, advance        | `sum`     | 0             |
| `ArmySize`                     | `Player`, rival or null  | `product` | 1             |
| `AttackConfidence`             | `Player`, other `Player` | `product` | 1             |
| `BuildWeight`                  | `Player`, item           | `product` | 1             |
| `Expansion`                    | `Player`                 | `product` | 1             |
| `HomeGuard`                    | `Player`                 | `product` | 1             |
| `LandCare`                     | `Player`                 | `product` | 1             |
| `MarchCaution`                 | `Player`, other `Player` | `sum`     | 0             |
| `MilitaryUnhappinessTolerance` | `Player`                 | `sum`     | 0             |
| `OverseasReach`                | `Player`                 | `product` | 1             |
| `OverseasRoom`                 | `Player`                 | `sum`     | 0             |
| `OverseasSettlers`             | `Player`                 | `sum`     | 0             |
| `PollutionConcern`             | `Player`                 | `product` | 1             |
| `ScienceBias`                  | `Player`                 | `sum`     | 0             |
| `SeaAmbition`                  | `Player`                 | `product` | 1             |
| `WantedAdvances`               | `Player`                 | `union`   | `null`        |
| `WarStrain`                    | `Player`                 | `sum`     | 0             |

Traits are looked up by the leader's class in the `TraitRegistry` when a rule is asked (`leaderTraits`), not taken from
the leader, which keeps the ones registered when it was created.

`lib/personalityRules` has all but `OverseasRoom` of them for a game whose leaders have only traits, with no lists of their own
(Civilization III's and IV's): `personalityRules('civ4-civilizations', terms, game)`, where `terms` says what of the
game's is for science, for war and a building, how good each advance is, and which a player learns in the end.

## Where a leader stands

For how aggressive, expansionist or militaristic a leader is, ask `playerPlace(traitRegistry, player, AggressionScale)`,
from -1 to 1 (core-civilization's `leaderPlace`), rather than checking for a trait. `roundedPlayerPlace` gives the same to
the nearest whole step, for rules whose attitudes are -1, 0 or 1.

## A personality of a player's own

A player can stand somewhere other than where their leader's traits put them: a leader built for one game, or somebody
else playing a seat. Their places are kept per game and saved with it:

```ts
import { personalities } from '@civ-clone/base-leader-personality/Personality';

game.extension(personalities).forPlayer(player).setPlace(DevelopmentScale, 0.4);
```

- `playerPlace` and `roundedPlayerPlace` read a player's own place first, scale by scale, and their leader's where they
  have none. They read the shared game's personalities unless given another game's as their last argument.
- A set of rules calls `registerPersonalities(game)` as it registers, so that a save holding personalities loads.
- A game whose players all follow their leaders holds no personalities, and its save is as it was.
- For a rule that can't follow a place smoothly, such as a list of advances, use `standsWith(traitRegistry, TraitType)`
  where `leaderHas` was: it is the same for a player who follows their leader, and for a player with a place of their
  own on the trait's scale it holds when that place, to the nearest whole step, is the trait's.

## Scales split out of the three

`Scales` brings eight scales, one for each behaviour the rule types here govern: `LearningScale`, `BuildingScale`,
`ArmyScale`, `WarWearinessScale`, `SettlingScale`, `SeafaringScale`, `BoldnessScale` and `StewardshipScale`.

Each follows one of core-civilization's three by default (`ScaleDefault`), so a leader nobody has moved stands where it
always did. `playerPlace` works that out from where the player stands, own places included: a player given only a
`MilitarismScale` of their own still moves everything that follows it, and one given a `LearningScale` moves that alone.
A leader's trait with a place on a split scale (`TraitPlace`) counts before the default, so that scale then follows
nothing for that leader.

`StewardshipScale` follows two scales at once, so its default is only roughly where a leader stands: a rule set whose
pollution rules read militarism and aggression keeps reading them until a player has a place of their own on it, and
giving a player the place `playerPlace` reports is then a change.

`knownScales()` lists every scale there is to stand on, for a setup to offer.
