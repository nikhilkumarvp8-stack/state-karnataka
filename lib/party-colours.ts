// The colour for each party that currently holds a seat. The colours themselves
// are in party-colours.json, so the data scripts can read and check them too.
//
// How they were chosen (the same rules for every party):
// - Each party gets the colour it is commonly shown in: INC blue, BJP saffron,
//   JD(S) green. All are drawn the same way: same see-through strength on the
//   map, same label shape in the panel and legend. No party gets the site's own
//   red or gold.
// - Independents and small parties get neutral greys, each a clearly different
//   lightness, so none looks like a big party or like an empty shape.
// - Tested so every pair stays clearly different for normal vision and for the
//   three main kinds of colour blindness (protanopia, deuteranopia,
//   tritanopia), and so the label text on every colour has a contrast of at
//   least 4.5 to 1. npm run check:data repeats these tests.
// - Colour is never the only clue: the party's name is always written in text.
//
// A party missing from this list stops npm run data:panel, so a new party's
// colour is always chosen on purpose, never by accident.
import colours from "./party-colours.json";

export type PartyColour = { fill: string; text: string };

export const PARTY_COLOURS = colours as Record<string, PartyColour>;

// Shown when party colours are switched off, and for any party not in the list
export const NEUTRAL_COLOUR: PartyColour = { fill: "#ede9e3", text: "#1c1917" };

export function partyColour(party: string): PartyColour {
  return PARTY_COLOURS[party] ?? NEUTRAL_COLOUR;
}
