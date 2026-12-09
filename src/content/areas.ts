/*
  Service areas, exactly as listed on scruggselectrictampa.com (Dec 2026).
  Feeds the Service Areas page, the home teaser and schema areaServed.
*/
export const counties = ["Hillsborough County", "Pinellas County"];

export const areaGroups: { county: string; places: string[] }[] = [
  {
    county: "Tampa neighborhoods",
    places: [
      "Seminole Heights",
      "Ybor City",
      "Hyde Park",
      "South Tampa",
      "West Tampa",
      "North Tampa",
      "New Tampa",
      "Carrollwood",
      "Town ’N’ Country",
    ],
  },
  {
    county: "Hillsborough County",
    places: [
      "Tampa",
      "Brandon",
      "Riverview",
      "Plant City",
      "Lutz",
      "Temple Terrace",
      "Lithia",
      "Apollo Beach",
      "Sun City Center",
    ],
  },
  {
    county: "Pinellas County",
    places: [
      "St. Petersburg",
      "Clearwater",
      "Largo",
      "Dunedin",
      "Palm Harbor",
      "Tarpon Springs",
      "Safety Harbor",
      "Oldsmar",
      "Gulfport",
      "Seminole",
    ],
  },
  {
    county: "Pasco County",
    places: ["Wesley Chapel"],
  },
];

/** Short list for the home page teaser. */
export const featuredAreas = [
  "Seminole Heights",
  "Tampa",
  "St. Petersburg",
  "Clearwater",
  "Brandon",
  "Riverview",
  "Wesley Chapel",
  "Lutz",
  "Carrollwood",
  "Temple Terrace",
  "Safety Harbor",
  "Apollo Beach",
];

/** City-level places for schema areaServed (neighborhoods excluded). */
export const schemaCities = areaGroups.filter((g) => g.county !== "Tampa neighborhoods").flatMap((g) => g.places);
