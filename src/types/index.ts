export type PropertyType =
  | "single_family"
  | "duplex"
  | "triplex"
  | "quadplex"
  | "townhome"
  | "condo"
  | "manufactured"
  | "build_to_rent"
  | "multifamily_small"
  | "multifamily_mid"
  | "multifamily_large"
  | "student_housing"
  | "affordable_housing"
  | "office_a"
  | "office_b"
  | "office_c"
  | "retail_strip"
  | "retail_power"
  | "retail_mall"
  | "mixed_use"
  | "medical_office"
  | "coworking"
  | "warehouse"
  | "distribution"
  | "cold_storage"
  | "flex_industrial"
  | "manufacturing"
  | "hotel"
  | "self_storage"
  | "mobile_home_park"
  | "rv_park"
  | "senior_living"
  | "land_raw"
  | "land_entitled"
  | "land_agricultural"

export type PropertyCategory =
  | "residential"
  | "multifamily"
  | "commercial"
  | "industrial"
  | "specialty"

export type InvestmentStrategy =
  | "fix_and_flip"
  | "brrrr"
  | "long_term_rental"
  | "short_term_rental"
  | "value_add"
  | "core"
  | "core_plus"
  | "opportunistic"
  | "development"

export interface Property {
  id: string
  name: string
  address: string
  city: string
  state: string
  zip: string
  county: string
  type: PropertyType
  category: PropertyCategory
  price: number
  sqft: number
  lotSize: number
  units: number
  yearBuilt: number
  zoning: string
  lat: number
  lng: number
  capRate: number
  noi: number
  cashOnCash: number
  irr: number
  grm: number
  dscr: number
  grossYield: number
  operatingExpenseRatio: number
  rehabCost: number
  arv: number
  equityPotential: number
  rentEstimate: number
  occupancy: number
  growthScore: number
  riskScore: number
  aiScore: number
  image: string
  strategy: InvestmentStrategy[]
  insuranceRisk: number
  naturalDisasterRisk: number
  marketVolatility: number
  tenantStability: number
  vacancyTrend: number
  populationGrowth: number
  rentGrowth: number
  jobGrowth: number
  medianIncome: number
  crimeIndex: number
  schoolRating: number
  opportunityZone: boolean
  floodZone: boolean
  offMarket: boolean
  createdAt: string
}

export interface Market {
  id: string
  metro: string
  state: string
  populationGrowth: number
  rentGrowth: number
  jobGrowth: number
  volatilityIndex: number
  medianPrice: number
  avgCapRate: number
}

export interface FilterState {
  priceMin: number
  priceMax: number
  capRateMin: number
  capRateMax: number
  cashOnCashMin: number
  sqftMin: number
  sqftMax: number
  unitsMin: number
  unitsMax: number
  yearBuiltMin: number
  categories: PropertyCategory[]
  types: PropertyType[]
  strategies: InvestmentStrategy[]
  states: string[]
  riskScoreMax: number
  aiScoreMin: number
  opportunityZone: boolean | null
  offMarket: boolean | null
  occupancyMin: number
}

export type AIMode =
  | "underwriter"
  | "market_analyst"
  | "developer"
  | "risk_advisor"
  | "legal_summary"

export interface AIMessage {
  id: string
  role: "user" | "assistant" | "system"
  content: string
  mode: AIMode
  timestamp: string
}

export interface SubscriptionTier {
  id: string
  name: string
  price: number
  features: string[]
  limits: {
    searches: number
    aiCredits: number
    savedDeals: number
    portfolios: number
  }
}
