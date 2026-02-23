import { Property, Market } from "@/types"

const propertyImages = [
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  "https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=800&q=80",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
]

const cities = [
  { city: "Austin", state: "TX", lat: 30.267, lng: -97.743, zip: "78701", county: "Travis" },
  { city: "Miami", state: "FL", lat: 25.761, lng: -80.191, zip: "33101", county: "Miami-Dade" },
  { city: "Phoenix", state: "AZ", lat: 33.448, lng: -112.074, zip: "85001", county: "Maricopa" },
  { city: "Nashville", state: "TN", lat: 36.162, lng: -86.781, zip: "37201", county: "Davidson" },
  { city: "Denver", state: "CO", lat: 39.739, lng: -104.990, zip: "80201", county: "Denver" },
  { city: "Charlotte", state: "NC", lat: 35.227, lng: -80.843, zip: "28201", county: "Mecklenburg" },
  { city: "Tampa", state: "FL", lat: 27.950, lng: -82.457, zip: "33601", county: "Hillsborough" },
  { city: "Raleigh", state: "NC", lat: 35.779, lng: -78.638, zip: "27601", county: "Wake" },
  { city: "Dallas", state: "TX", lat: 32.776, lng: -96.796, zip: "75201", county: "Dallas" },
  { city: "Atlanta", state: "GA", lat: 33.748, lng: -84.387, zip: "30301", county: "Fulton" },
  { city: "Boise", state: "ID", lat: 43.615, lng: -116.202, zip: "83701", county: "Ada" },
  { city: "Salt Lake City", state: "UT", lat: 40.760, lng: -111.891, zip: "84101", county: "Salt Lake" },
  { city: "San Antonio", state: "TX", lat: 29.424, lng: -98.493, zip: "78201", county: "Bexar" },
  { city: "Jacksonville", state: "FL", lat: 30.332, lng: -81.655, zip: "32099", county: "Duval" },
  { city: "Columbus", state: "OH", lat: 39.961, lng: -82.998, zip: "43085", county: "Franklin" },
  { city: "Indianapolis", state: "IN", lat: 39.768, lng: -86.158, zip: "46201", county: "Marion" },
  { city: "Las Vegas", state: "NV", lat: 36.171, lng: -115.139, zip: "89101", county: "Clark" },
  { city: "Oklahoma City", state: "OK", lat: 35.467, lng: -97.516, zip: "73101", county: "Oklahoma" },
  { city: "Tucson", state: "AZ", lat: 32.221, lng: -110.926, zip: "85701", county: "Pima" },
  { city: "Memphis", state: "TN", lat: 35.149, lng: -90.048, zip: "38101", county: "Shelby" },
]

const propertyTypes = [
  { type: "single_family" as const, category: "residential" as const, name: "Single Family Home" },
  { type: "duplex" as const, category: "residential" as const, name: "Duplex" },
  { type: "quadplex" as const, category: "residential" as const, name: "Quadplex" },
  { type: "townhome" as const, category: "residential" as const, name: "Townhome" },
  { type: "condo" as const, category: "residential" as const, name: "Condo" },
  { type: "multifamily_small" as const, category: "multifamily" as const, name: "Apartment Complex" },
  { type: "multifamily_mid" as const, category: "multifamily" as const, name: "Mid-Rise Apartments" },
  { type: "office_b" as const, category: "commercial" as const, name: "Office Building" },
  { type: "retail_strip" as const, category: "commercial" as const, name: "Retail Strip Center" },
  { type: "mixed_use" as const, category: "commercial" as const, name: "Mixed-Use Development" },
  { type: "warehouse" as const, category: "industrial" as const, name: "Warehouse" },
  { type: "distribution" as const, category: "industrial" as const, name: "Distribution Center" },
  { type: "self_storage" as const, category: "specialty" as const, name: "Self Storage Facility" },
  { type: "mobile_home_park" as const, category: "specialty" as const, name: "Mobile Home Park" },
  { type: "hotel" as const, category: "specialty" as const, name: "Hotel" },
]

const strategies = [
  "fix_and_flip",
  "brrrr",
  "long_term_rental",
  "short_term_rental",
  "value_add",
  "core",
  "core_plus",
  "opportunistic",
  "development",
] as const

const streetNames = [
  "Oak", "Maple", "Cedar", "Pine", "Elm", "Main", "Market", "Commerce",
  "Industrial", "Park", "Lake", "River", "Highland", "Sunset", "Venture",
  "Enterprise", "Innovation", "Summit", "Horizon", "Liberty",
]

const streetTypes = ["St", "Ave", "Blvd", "Dr", "Way", "Rd", "Ln", "Ct"]

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min
}

function randomInt(min: number, max: number): number {
  return Math.floor(randomBetween(min, max))
}

function pickRandom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function generateProperty(index: number): Property {
  const loc = pickRandom(cities)
  const propType = pickRandom(propertyTypes)
  const price = propType.category === "residential"
    ? randomInt(150_000, 900_000)
    : propType.category === "multifamily"
    ? randomInt(800_000, 15_000_000)
    : propType.category === "commercial"
    ? randomInt(500_000, 25_000_000)
    : propType.category === "industrial"
    ? randomInt(1_000_000, 30_000_000)
    : randomInt(300_000, 10_000_000)

  const units = propType.category === "residential"
    ? propType.type === "single_family" ? 1 : propType.type === "duplex" ? 2 : propType.type === "quadplex" ? 4 : 1
    : propType.category === "multifamily"
    ? randomInt(8, 200)
    : propType.category === "specialty"
    ? randomInt(10, 300)
    : 1

  const sqft = propType.category === "residential"
    ? randomInt(800, 4000)
    : propType.category === "multifamily"
    ? units * randomInt(600, 1000)
    : randomInt(5000, 100000)

  const noi = price * randomBetween(0.04, 0.12)
  const capRate = (noi / price) * 100
  const rentEstimate = propType.category === "residential"
    ? randomInt(1200, 4500)
    : noi / 12 * randomBetween(0.85, 0.95)

  const strategyCount = randomInt(1, 4)
  const shuffled = [...strategies].sort(() => Math.random() - 0.5)
  const selectedStrategies = shuffled.slice(0, strategyCount)

  const aiScore = randomInt(45, 98)
  const riskScore = randomInt(10, 85)

  return {
    id: `prop-${index.toString().padStart(4, "0")}`,
    name: `${propType.name} at ${randomInt(100, 9999)} ${pickRandom(streetNames)} ${pickRandom(streetTypes)}`,
    address: `${randomInt(100, 9999)} ${pickRandom(streetNames)} ${pickRandom(streetTypes)}`,
    city: loc.city,
    state: loc.state,
    zip: loc.zip,
    county: loc.county,
    type: propType.type,
    category: propType.category,
    price,
    sqft,
    lotSize: sqft * randomBetween(1.5, 5),
    units,
    yearBuilt: randomInt(1960, 2024),
    zoning: pickRandom(["R-1", "R-2", "R-3", "C-1", "C-2", "M-1", "MU", "PUD"]),
    lat: loc.lat + randomBetween(-0.15, 0.15),
    lng: loc.lng + randomBetween(-0.15, 0.15),
    capRate: Math.round(capRate * 10) / 10,
    noi: Math.round(noi),
    cashOnCash: Math.round(randomBetween(4, 25) * 10) / 10,
    irr: Math.round(randomBetween(8, 35) * 10) / 10,
    grm: Math.round(randomBetween(5, 20) * 10) / 10,
    dscr: Math.round(randomBetween(0.8, 2.5) * 100) / 100,
    grossYield: Math.round(randomBetween(4, 15) * 10) / 10,
    operatingExpenseRatio: Math.round(randomBetween(25, 55) * 10) / 10,
    rehabCost: randomInt(0, 150000),
    arv: Math.round(price * randomBetween(1.1, 1.8)),
    equityPotential: Math.round(randomBetween(5, 50) * 10) / 10,
    rentEstimate: Math.round(rentEstimate),
    occupancy: Math.round(randomBetween(75, 100) * 10) / 10,
    growthScore: Math.round(randomBetween(30, 95) * 10) / 10,
    riskScore,
    aiScore,
    image: pickRandom(propertyImages),
    strategy: selectedStrategies as Property["strategy"],
    insuranceRisk: randomInt(10, 80),
    naturalDisasterRisk: randomInt(5, 70),
    marketVolatility: randomInt(10, 60),
    tenantStability: randomInt(40, 95),
    vacancyTrend: Math.round(randomBetween(-5, 5) * 10) / 10,
    populationGrowth: Math.round(randomBetween(-1, 8) * 10) / 10,
    rentGrowth: Math.round(randomBetween(-2, 12) * 10) / 10,
    jobGrowth: Math.round(randomBetween(-1, 10) * 10) / 10,
    medianIncome: randomInt(35000, 120000),
    crimeIndex: randomInt(10, 80),
    schoolRating: randomInt(3, 10),
    opportunityZone: Math.random() > 0.7,
    floodZone: Math.random() > 0.8,
    offMarket: Math.random() > 0.6,
    createdAt: new Date(Date.now() - randomInt(0, 90) * 86400000).toISOString(),
  }
}

export const mockProperties: Property[] = Array.from({ length: 200 }, (_, i) => generateProperty(i))

export const mockMarkets: Market[] = [
  { id: "m1", metro: "Austin-Round Rock", state: "TX", populationGrowth: 4.2, rentGrowth: 8.5, jobGrowth: 6.1, volatilityIndex: 35, medianPrice: 485000, avgCapRate: 5.8 },
  { id: "m2", metro: "Miami-Fort Lauderdale", state: "FL", populationGrowth: 3.1, rentGrowth: 11.2, jobGrowth: 4.8, volatilityIndex: 42, medianPrice: 550000, avgCapRate: 5.2 },
  { id: "m3", metro: "Phoenix-Mesa", state: "AZ", populationGrowth: 3.8, rentGrowth: 7.9, jobGrowth: 5.5, volatilityIndex: 30, medianPrice: 395000, avgCapRate: 6.1 },
  { id: "m4", metro: "Nashville-Davidson", state: "TN", populationGrowth: 2.9, rentGrowth: 6.8, jobGrowth: 4.2, volatilityIndex: 28, medianPrice: 420000, avgCapRate: 5.9 },
  { id: "m5", metro: "Denver-Aurora", state: "CO", populationGrowth: 2.4, rentGrowth: 5.5, jobGrowth: 3.8, volatilityIndex: 32, medianPrice: 525000, avgCapRate: 5.4 },
  { id: "m6", metro: "Charlotte-Concord", state: "NC", populationGrowth: 3.5, rentGrowth: 7.2, jobGrowth: 5.1, volatilityIndex: 25, medianPrice: 365000, avgCapRate: 6.3 },
  { id: "m7", metro: "Tampa-St. Petersburg", state: "FL", populationGrowth: 3.3, rentGrowth: 9.1, jobGrowth: 4.5, volatilityIndex: 38, medianPrice: 380000, avgCapRate: 6.0 },
  { id: "m8", metro: "Dallas-Fort Worth", state: "TX", populationGrowth: 3.6, rentGrowth: 6.5, jobGrowth: 5.8, volatilityIndex: 27, medianPrice: 410000, avgCapRate: 5.7 },
  { id: "m9", metro: "Atlanta-Sandy Springs", state: "GA", populationGrowth: 2.8, rentGrowth: 7.8, jobGrowth: 4.9, volatilityIndex: 31, medianPrice: 375000, avgCapRate: 6.2 },
  { id: "m10", metro: "Las Vegas-Henderson", state: "NV", populationGrowth: 3.0, rentGrowth: 8.2, jobGrowth: 4.1, volatilityIndex: 45, medianPrice: 350000, avgCapRate: 6.5 },
]

export const subscriptionTiers = [
  {
    id: "starter",
    name: "Starter",
    price: 49,
    features: [
      "100 property searches/month",
      "Basic financial analysis",
      "10 AI assistant queries/day",
      "5 saved deals",
      "Email support",
      "Residential properties only",
    ],
    limits: { searches: 100, aiCredits: 300, savedDeals: 5, portfolios: 1 },
  },
  {
    id: "pro",
    name: "Pro",
    price: 149,
    features: [
      "Unlimited property searches",
      "Advanced underwriting tools",
      "100 AI assistant queries/day",
      "Unlimited saved deals",
      "All property types",
      "Portfolio tracker",
      "Market heat maps",
      "Deal score algorithm",
      "Priority support",
    ],
    limits: { searches: -1, aiCredits: 3000, savedDeals: -1, portfolios: 10 },
  },
  {
    id: "institutional",
    name: "Institutional",
    price: 499,
    features: [
      "Everything in Pro",
      "Unlimited AI queries",
      "Off-market data access",
      "API access",
      "Syndication deal room",
      "Bulk property imports",
      "1031 exchange optimizer",
      "Lending comparison engine",
      "Custom AI models",
      "Dedicated account manager",
    ],
    limits: { searches: -1, aiCredits: -1, savedDeals: -1, portfolios: -1 },
  },
]
