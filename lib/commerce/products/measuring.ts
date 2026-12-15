import type { Product } from "../types.ts";

export const MEASURES = [
  {
    id: "stanley-33-716",
    model: "33-716",
    name: "Stanley FATMAX 16 ft tape",
    use: "For short spans such as a single door opening. Check the span before choosing a tape.",
    source: "https://www.stanleytools.com/en-us/product/33-716/fatmax-16-ft-x-125-tape-measure",
  },
  {
    id: "stanley-33-725",
    model: "33-725",
    name: "Stanley FATMAX 25 ft tape",
    use: "For a 20 or 24 ft wall, one pull covers the full distance.",
    source: "https://www.stanleytools.com/en-us/product/33-725/fatmax-25-ft-classic-tape-measure",
  },
  {
    id: "bosch-glm100-23",
    model: "GLM100-23",
    name: "Bosch BLAZE 100 ft laser measure",
    use: "For long bays or measuring alone. Check which end of the tool is the reference point.",
    source: "https://www.boschtools.com/us/en/products/glm100-23-0601072X10",
  },
] as const;

export const PRODUCTS: Product[] = MEASURES.map(({ id, name, model }) => ({
  id, name, kind: "measuring_tool",
  searchQuery: `${name} ${model}`, partnerUrls: {},
  priceClass: "$", priceClassChecked: "2026-12-12", specFactIds: [],
}));
