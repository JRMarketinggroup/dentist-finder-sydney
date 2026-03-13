export interface Suburb {
  name: string;
  slug: string;
  region: string;
}

const rawSuburbs = [
  // Inner West
  "Newtown", "Surry Hills", "Glebe", "Leichhardt", "Balmain", "Rozelle",
  "Marrickville", "Erskineville", "St Peters", "Sydenham", "Tempe",
  "Earlwood", "Canterbury", "Campsie", "Belmore",

  // Eastern Suburbs
  "Bondi", "Bondi Beach", "Bondi Junction", "Maroubra", "Coogee",
  "Clovelly", "Bronte", "Tamarama", "Woollahra", "Paddington",
  "Darlinghurst", "Kings Cross", "Potts Point", "Elizabeth Bay",
  "Rushcutters Bay", "Edgecliff", "Double Bay", "Rose Bay", "Vaucluse",
  "Watsons Bay", "Dover Heights", "Bellevue Hill", "Randwick",
  "Kensington", "Kingsford", "Mascot", "Rosebery", "Zetland",
  "Waterloo", "Redfern", "Alexandria", "Beaconsfield",

  // North Shore
  "Chatswood", "Lane Cove", "Artarmon", "Willoughby", "Naremburn",
  "Crows Nest", "St Leonards", "Wollstonecraft", "Waverton",
  "McMahons Point", "Lavender Bay", "Milsons Point", "Kirribilli",
  "Neutral Bay", "Cremorne", "Mosman", "Spit Junction", "Balmoral",
  "Lindfield", "Killara", "Gordon", "Pymble", "Turramurra",
  "Wahroonga", "Warrawee",

  // Northern Beaches
  "Manly", "Manly Vale", "Seaforth", "Brookvale", "Dee Why",
  "Collaroy", "Narrabeen", "Mona Vale", "Warriewood", "Ingleside",
  "Terrey Hills", "Duffys Forest", "Davidson", "Frenchs Forest",
  "Belrose", "Killarney Heights", "Forestville",

  // Upper North Shore / Hornsby
  "Hornsby", "Asquith", "Mount Colah", "Mount Kuring-Gai", "Berowra",
  "Berowra Heights", "Berowra Waters", "Cowan",

  // Parramatta / Hills
  "Parramatta", "North Parramatta", "Harris Park", "Rosehill",
  "Westmead", "Northmead", "Wentworthville", "Pendle Hill",
  "Girraween", "Old Toongabbie", "Toongabbie", "Seven Hills",
  "Rydalmere", "Dundas", "Telopea", "Dundas Valley", "Ermington",
  "Meadowbank", "Carlingford",

  // Ryde
  "Ryde", "West Ryde", "Eastwood", "Epping", "Marsfield",
  "North Ryde", "Macquarie Park",

  // Western Sydney
  "Blacktown", "Kings Park", "Lalor Park", "Minchinbury",
  "Huntingwood", "Eastern Creek", "Arndell Park", "Rooty Hill",
  "Mount Druitt", "Bidwill", "Hebersham", "Emerton",
  "Lethbridge Park", "Tregear", "Shalvey", "Whalan",
  "Colyton", "Werrington", "St Marys", "Kingswood",
  "Claremont Meadows", "Orchard Hills", "Penrith",

  // South Western Sydney
  "Liverpool", "Moorebank", "Hammondville", "Holsworthy",
  "Wattle Grove", "Prestons", "Lurnea", "Casula", "Glenfield",
  "Macquarie Fields", "Ingleburn", "Minto", "Campbelltown",
  "Blairmount", "Bow Bowing", "Raby", "Eagle Vale", "Airds",
  "Bradbury", "Rosemeadow", "Blair Athol", "Narellan",
  "Smeaton Grange", "Currans Hill", "Mount Annan",
  "Harrington Park", "Spring Farm", "Cobbitty", "Rossmore",
  "Kemps Creek", "Hinchinbrook", "Green Valley", "Miller",

  // Bankstown / Canterbury
  "Bankstown", "Yagoona", "Birrong", "Sefton", "Chester Hill",
  "Bass Hill", "Condell Park", "Greenacre", "Punchbowl",
  "Wiley Park", "Lakemba", "Potts Hill", "Chullora",
  "Regents Park", "Berala",

  // Fairfield
  "Fairfield", "Cabramatta", "Canley Vale", "Canley Heights",
  "Villawood", "Wetherill Park", "Smithfield",

  // Cumberland
  "Auburn", "Merrylands", "Granville", "Merrylands West",
  "Greystanes", "Pemulwuy", "Guildford", "Yennora",
  "Leightonfield", "South Granville", "Clyde", "Camellia",

  // Strathfield / Burwood / Homebush
  "Strathfield", "Burwood", "North Strathfield", "Homebush",
  "Homebush West", "Flemington", "Lidcombe", "Concord West",
  "Rhodes",

  // St George
  "Hurstville", "Kogarah", "Rockdale", "Bexley", "Bexley North",
  "Arncliffe", "Turrella", "Wolli Creek", "Bardwell Park",
  "Bardwell Valley", "Kingsgrove", "Beverly Hills", "Narwee",
  "Penshurst", "Mortdale", "Oatley", "Como", "Banksia",
  "Brighton-Le-Sands", "Monterey", "Ramsgate", "Sans Souci",
  "Dolls Point", "Sandringham",

  // Sutherland Shire
  "Cronulla", "Miranda", "Sutherland", "Engadine", "Caringbah",
  "Gymea", "Menai", "Jannali", "Oyster Bay", "Bonnet Bay",
  "Woronora", "Heathcote", "Waterfall", "Taren Point",
  "Gymea Bay", "Port Hacking", "Bundeena", "Maianbar",

  // Revesby / Padstow
  "Revesby", "Padstow", "Panania",

  // South Coast (near Sydney)
  "Helensburgh", "Stanwell Park", "Austinmer", "Thirroul",
  "Bulli", "Woonona", "Bellambi", "Corrimal", "Towradgi",
  "Fairy Meadow", "North Wollongong", "Wollongong",

  // Hawkesbury
  "Hawkesbury River", "Wisemans Ferry",

  // Shepherds Bay area
  "Shepherds Bay",
];

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getRegion(name: string): string {
  const regionMap: Record<string, string[]> = {
    "Inner West": ["Newtown", "Surry Hills", "Glebe", "Leichhardt", "Balmain", "Rozelle", "Marrickville", "Erskineville", "St Peters", "Sydenham", "Tempe", "Earlwood", "Canterbury", "Campsie", "Belmore"],
    "Eastern Suburbs": ["Bondi", "Bondi Beach", "Bondi Junction", "Maroubra", "Coogee", "Clovelly", "Bronte", "Tamarama", "Woollahra", "Paddington", "Darlinghurst", "Kings Cross", "Potts Point", "Elizabeth Bay", "Rushcutters Bay", "Edgecliff", "Double Bay", "Rose Bay", "Vaucluse", "Watsons Bay", "Dover Heights", "Bellevue Hill", "Randwick", "Kensington", "Kingsford", "Mascot", "Rosebery", "Zetland", "Waterloo", "Redfern", "Alexandria", "Beaconsfield"],
    "North Shore": ["Chatswood", "Lane Cove", "Artarmon", "Willoughby", "Naremburn", "Crows Nest", "St Leonards", "Wollstonecraft", "Waverton", "McMahons Point", "Lavender Bay", "Milsons Point", "Kirribilli", "Neutral Bay", "Cremorne", "Mosman", "Spit Junction", "Balmoral", "Lindfield", "Killara", "Gordon", "Pymble", "Turramurra", "Wahroonga", "Warrawee"],
    "Northern Beaches": ["Manly", "Manly Vale", "Seaforth", "Brookvale", "Dee Why", "Collaroy", "Narrabeen", "Mona Vale", "Warriewood", "Ingleside", "Terrey Hills", "Duffys Forest", "Davidson", "Frenchs Forest", "Belrose", "Killarney Heights", "Forestville"],
    "Upper North Shore": ["Hornsby", "Asquith", "Mount Colah", "Mount Kuring-Gai", "Berowra", "Berowra Heights", "Berowra Waters", "Cowan"],
    "Parramatta": ["Parramatta", "North Parramatta", "Harris Park", "Rosehill", "Westmead", "Northmead", "Wentworthville", "Pendle Hill", "Girraween", "Old Toongabbie", "Toongabbie", "Seven Hills", "Rydalmere", "Dundas", "Telopea", "Dundas Valley", "Ermington", "Meadowbank", "Carlingford"],
    "Ryde": ["Ryde", "West Ryde", "Eastwood", "Epping", "Marsfield", "North Ryde", "Macquarie Park"],
    "Western Sydney": ["Blacktown", "Kings Park", "Lalor Park", "Minchinbury", "Huntingwood", "Eastern Creek", "Arndell Park", "Rooty Hill", "Mount Druitt", "Bidwill", "Hebersham", "Emerton", "Lethbridge Park", "Tregear", "Shalvey", "Whalan", "Colyton", "Werrington", "St Marys", "Kingswood", "Claremont Meadows", "Orchard Hills", "Penrith"],
    "South Western Sydney": ["Liverpool", "Moorebank", "Hammondville", "Holsworthy", "Wattle Grove", "Prestons", "Lurnea", "Casula", "Glenfield", "Macquarie Fields", "Ingleburn", "Minto", "Campbelltown", "Blairmount", "Bow Bowing", "Raby", "Eagle Vale", "Airds", "Bradbury", "Rosemeadow", "Blair Athol", "Narellan", "Smeaton Grange", "Currans Hill", "Mount Annan", "Harrington Park", "Spring Farm", "Cobbitty", "Rossmore", "Kemps Creek", "Hinchinbrook", "Green Valley", "Miller"],
    "Bankstown": ["Bankstown", "Yagoona", "Birrong", "Sefton", "Chester Hill", "Bass Hill", "Condell Park", "Greenacre", "Punchbowl", "Wiley Park", "Lakemba", "Potts Hill", "Chullora", "Regents Park", "Berala"],
    "Fairfield": ["Fairfield", "Cabramatta", "Canley Vale", "Canley Heights", "Villawood", "Wetherill Park", "Smithfield"],
    "Cumberland": ["Auburn", "Merrylands", "Granville", "Merrylands West", "Greystanes", "Pemulwuy", "Guildford", "Yennora", "Leightonfield", "South Granville", "Clyde", "Camellia"],
    "Strathfield & Burwood": ["Strathfield", "Burwood", "North Strathfield", "Homebush", "Homebush West", "Flemington", "Lidcombe", "Concord West", "Rhodes"],
    "St George": ["Hurstville", "Kogarah", "Rockdale", "Bexley", "Bexley North", "Arncliffe", "Turrella", "Wolli Creek", "Bardwell Park", "Bardwell Valley", "Kingsgrove", "Beverly Hills", "Narwee", "Penshurst", "Mortdale", "Oatley", "Como", "Banksia", "Brighton-Le-Sands", "Monterey", "Ramsgate", "Sans Souci", "Dolls Point", "Sandringham"],
    "Sutherland Shire": ["Cronulla", "Miranda", "Sutherland", "Engadine", "Caringbah", "Gymea", "Menai", "Jannali", "Oyster Bay", "Bonnet Bay", "Woronora", "Heathcote", "Waterfall", "Taren Point", "Gymea Bay", "Port Hacking", "Bundeena", "Maianbar", "Revesby", "Padstow", "Panania"],
    "Illawarra": ["Helensburgh", "Stanwell Park", "Austinmer", "Thirroul", "Bulli", "Woonona", "Bellambi", "Corrimal", "Towradgi", "Fairy Meadow", "North Wollongong", "Wollongong"],
    "Hawkesbury": ["Hawkesbury River", "Wisemans Ferry", "Shepherds Bay"],
  };

  for (const [region, suburbs] of Object.entries(regionMap)) {
    if (suburbs.includes(name)) return region;
  }
  return "Greater Sydney";
}

// Deduplicate suburbs
const uniqueNames = Array.from(new Set(rawSuburbs));

export const suburbs: Suburb[] = uniqueNames.map((name) => ({
  name,
  slug: toSlug(name),
  region: getRegion(name),
}));

export const suburbsByRegion: Record<string, Suburb[]> = suburbs.reduce(
  (acc, suburb) => {
    if (!acc[suburb.region]) acc[suburb.region] = [];
    acc[suburb.region].push(suburb);
    return acc;
  },
  {} as Record<string, Suburb[]>
);

export function getSuburbBySlug(slug: string): Suburb | undefined {
  return suburbs.find((s) => s.slug === slug);
}

export function getNearbySuburbs(suburb: Suburb, count = 6): Suburb[] {
  // Return other suburbs in the same region, then fill from nearby regions
  const sameRegion = suburbs.filter(
    (s) => s.region === suburb.region && s.slug !== suburb.slug
  );
  if (sameRegion.length >= count) return sameRegion.slice(0, count);

  const others = suburbs.filter(
    (s) => s.region !== suburb.region && s.slug !== suburb.slug
  );
  return [...sameRegion, ...others].slice(0, count);
}
