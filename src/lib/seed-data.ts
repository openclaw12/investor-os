// Realistic seed data generators for 1000+ properties

const states = [
  { abbr: "TX", cities: [
    { city: "Austin", county: "Travis", lat: 30.267, lng: -97.743, zips: ["78701","78702","78704","78745","78748"] },
    { city: "Dallas", county: "Dallas", lat: 32.776, lng: -96.796, zips: ["75201","75202","75204","75206","75219"] },
    { city: "Houston", county: "Harris", lat: 29.760, lng: -95.369, zips: ["77002","77004","77006","77019","77027"] },
    { city: "San Antonio", county: "Bexar", lat: 29.424, lng: -98.493, zips: ["78201","78204","78205","78207","78210"] },
    { city: "Fort Worth", county: "Tarrant", lat: 32.755, lng: -97.330, zips: ["76102","76104","76107","76109","76116"] },
  ]},
  { abbr: "FL", cities: [
    { city: "Miami", county: "Miami-Dade", lat: 25.761, lng: -80.191, zips: ["33101","33109","33125","33130","33132"] },
    { city: "Tampa", county: "Hillsborough", lat: 27.950, lng: -82.457, zips: ["33601","33602","33603","33606","33609"] },
    { city: "Orlando", county: "Orange", lat: 28.538, lng: -81.379, zips: ["32801","32803","32806","32809","32819"] },
    { city: "Jacksonville", county: "Duval", lat: 30.332, lng: -81.655, zips: ["32099","32202","32204","32207","32210"] },
  ]},
  { abbr: "AZ", cities: [
    { city: "Phoenix", county: "Maricopa", lat: 33.448, lng: -112.074, zips: ["85001","85003","85004","85006","85008"] },
    { city: "Scottsdale", county: "Maricopa", lat: 33.494, lng: -111.926, zips: ["85250","85251","85253","85254","85260"] },
    { city: "Tucson", county: "Pima", lat: 32.221, lng: -110.926, zips: ["85701","85705","85710","85711","85716"] },
  ]},
  { abbr: "TN", cities: [
    { city: "Nashville", county: "Davidson", lat: 36.162, lng: -86.781, zips: ["37201","37203","37206","37208","37209"] },
    { city: "Memphis", county: "Shelby", lat: 35.149, lng: -90.048, zips: ["38101","38103","38104","38106","38109"] },
  ]},
  { abbr: "CO", cities: [
    { city: "Denver", county: "Denver", lat: 39.739, lng: -104.990, zips: ["80201","80202","80204","80205","80206"] },
    { city: "Colorado Springs", county: "El Paso", lat: 38.833, lng: -104.821, zips: ["80901","80903","80905","80907","80909"] },
  ]},
  { abbr: "NC", cities: [
    { city: "Charlotte", county: "Mecklenburg", lat: 35.227, lng: -80.843, zips: ["28201","28202","28203","28204","28205"] },
    { city: "Raleigh", county: "Wake", lat: 35.779, lng: -78.638, zips: ["27601","27603","27604","27605","27607"] },
  ]},
  { abbr: "GA", cities: [
    { city: "Atlanta", county: "Fulton", lat: 33.748, lng: -84.387, zips: ["30301","30303","30305","30306","30308"] },
    { city: "Savannah", county: "Chatham", lat: 32.083, lng: -81.099, zips: ["31401","31404","31405","31406","31410"] },
  ]},
  { abbr: "NV", cities: [
    { city: "Las Vegas", county: "Clark", lat: 36.171, lng: -115.139, zips: ["89101","89102","89104","89109","89119"] },
    { city: "Henderson", county: "Clark", lat: 36.039, lng: -114.981, zips: ["89002","89011","89012","89014","89015"] },
  ]},
  { abbr: "OH", cities: [
    { city: "Columbus", county: "Franklin", lat: 39.961, lng: -82.998, zips: ["43085","43201","43202","43205","43206"] },
    { city: "Cleveland", county: "Cuyahoga", lat: 41.499, lng: -81.694, zips: ["44101","44102","44103","44106","44113"] },
  ]},
  { abbr: "IN", cities: [
    { city: "Indianapolis", county: "Marion", lat: 39.768, lng: -86.158, zips: ["46201","46202","46204","46205","46208"] },
  ]},
  { abbr: "OK", cities: [
    { city: "Oklahoma City", county: "Oklahoma", lat: 35.467, lng: -97.516, zips: ["73101","73102","73103","73104","73106"] },
  ]},
  { abbr: "ID", cities: [
    { city: "Boise", county: "Ada", lat: 43.615, lng: -116.202, zips: ["83701","83702","83703","83704","83706"] },
  ]},
  { abbr: "UT", cities: [
    { city: "Salt Lake City", county: "Salt Lake", lat: 40.760, lng: -111.891, zips: ["84101","84102","84103","84104","84105"] },
  ]},
  { abbr: "CA", cities: [
    { city: "Los Angeles", county: "Los Angeles", lat: 34.052, lng: -118.243, zips: ["90001","90012","90015","90024","90028"] },
    { city: "San Diego", county: "San Diego", lat: 32.715, lng: -117.161, zips: ["92101","92102","92103","92104","92109"] },
    { city: "Sacramento", county: "Sacramento", lat: 38.581, lng: -121.494, zips: ["95811","95814","95816","95818","95819"] },
  ]},
  { abbr: "WA", cities: [
    { city: "Seattle", county: "King", lat: 47.606, lng: -122.332, zips: ["98101","98102","98103","98104","98109"] },
  ]},
  { abbr: "NY", cities: [
    { city: "New York", county: "New York", lat: 40.712, lng: -74.006, zips: ["10001","10002","10003","10010","10016"] },
    { city: "Buffalo", county: "Erie", lat: 42.886, lng: -78.878, zips: ["14201","14202","14203","14204","14207"] },
  ]},
]

const propertyConfigs = [
  { type: "SINGLE_FAMILY", category: "RESIDENTIAL", namePrefix: "Single Family Home", priceRange: [150000, 1200000], sqftRange: [800, 4500], unitRange: [1,1], bedRange: [2,6], bathRange: [1,4] },
  { type: "DUPLEX", category: "RESIDENTIAL", namePrefix: "Duplex", priceRange: [200000, 800000], sqftRange: [1200, 3200], unitRange: [2,2], bedRange: [2,4], bathRange: [2,4] },
  { type: "TRIPLEX", category: "RESIDENTIAL", namePrefix: "Triplex", priceRange: [300000, 1100000], sqftRange: [2000, 4500], unitRange: [3,3], bedRange: [3,6], bathRange: [3,6] },
  { type: "QUADPLEX", category: "RESIDENTIAL", namePrefix: "Quadplex", priceRange: [400000, 1500000], sqftRange: [2800, 6000], unitRange: [4,4], bedRange: [4,8], bathRange: [4,8] },
  { type: "TOWNHOME", category: "RESIDENTIAL", namePrefix: "Townhome", priceRange: [180000, 700000], sqftRange: [1000, 2800], unitRange: [1,1], bedRange: [2,4], bathRange: [1,3] },
  { type: "CONDO", category: "RESIDENTIAL", namePrefix: "Condominium", priceRange: [120000, 900000], sqftRange: [500, 2200], unitRange: [1,1], bedRange: [1,3], bathRange: [1,3] },
  { type: "MULTIFAMILY_SMALL", category: "MULTIFAMILY", namePrefix: "Apartment Complex", priceRange: [800000, 8000000], sqftRange: [5000, 30000], unitRange: [5,50], bedRange: [null,null], bathRange: [null,null] },
  { type: "MULTIFAMILY_MID", category: "MULTIFAMILY", namePrefix: "Mid-Rise Apartments", priceRange: [3000000, 20000000], sqftRange: [20000, 100000], unitRange: [50,200], bedRange: [null,null], bathRange: [null,null] },
  { type: "MULTIFAMILY_LARGE", category: "MULTIFAMILY", namePrefix: "High-Rise Apartments", priceRange: [10000000, 50000000], sqftRange: [50000, 300000], unitRange: [200,500], bedRange: [null,null], bathRange: [null,null] },
  { type: "OFFICE", category: "COMMERCIAL", namePrefix: "Office Building", priceRange: [500000, 30000000], sqftRange: [3000, 150000], unitRange: [1,1], bedRange: [null,null], bathRange: [null,null] },
  { type: "RETAIL", category: "COMMERCIAL", namePrefix: "Retail Center", priceRange: [400000, 15000000], sqftRange: [2000, 80000], unitRange: [1,20], bedRange: [null,null], bathRange: [null,null] },
  { type: "MIXED_USE", category: "COMMERCIAL", namePrefix: "Mixed-Use Development", priceRange: [1000000, 25000000], sqftRange: [5000, 100000], unitRange: [2,50], bedRange: [null,null], bathRange: [null,null] },
  { type: "WAREHOUSE", category: "INDUSTRIAL", namePrefix: "Warehouse", priceRange: [500000, 20000000], sqftRange: [5000, 200000], unitRange: [1,1], bedRange: [null,null], bathRange: [null,null] },
  { type: "DISTRIBUTION", category: "INDUSTRIAL", namePrefix: "Distribution Center", priceRange: [2000000, 40000000], sqftRange: [20000, 500000], unitRange: [1,1], bedRange: [null,null], bathRange: [null,null] },
  { type: "SELF_STORAGE", category: "SPECIALTY", namePrefix: "Self Storage Facility", priceRange: [500000, 10000000], sqftRange: [10000, 80000], unitRange: [50,500], bedRange: [null,null], bathRange: [null,null] },
  { type: "HOTEL", category: "SPECIALTY", namePrefix: "Hotel", priceRange: [2000000, 30000000], sqftRange: [10000, 200000], unitRange: [30,300], bedRange: [null,null], bathRange: [null,null] },
  { type: "MOBILE_HOME_PARK", category: "SPECIALTY", namePrefix: "Mobile Home Park", priceRange: [500000, 8000000], sqftRange: [20000, 200000], unitRange: [20,200], bedRange: [null,null], bathRange: [null,null] },
  { type: "LAND", category: "SPECIALTY", namePrefix: "Land Parcel", priceRange: [50000, 5000000], sqftRange: [5000, 500000], unitRange: [0,0], bedRange: [null,null], bathRange: [null,null] },
]

const streetNames = [
  "Oak","Maple","Cedar","Pine","Elm","Main","Market","Commerce","Industrial","Park",
  "Lake","River","Highland","Sunset","Venture","Enterprise","Innovation","Summit","Horizon","Liberty",
  "Broadway","Washington","Jefferson","Lincoln","Madison","Jackson","Monroe","Adams","Kennedy","Roosevelt",
  "Peachtree","Magnolia","Cypress","Birch","Willow","Poplar","Chestnut","Walnut","Cherry","Ash",
]
const streetTypes = ["St","Ave","Blvd","Dr","Way","Rd","Ln","Ct","Pl","Ter"]

const images = [
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  "https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=800&q=80",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
  "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
]

const zonings = ["R-1","R-2","R-3","R-4","C-1","C-2","C-3","M-1","M-2","MU","PUD","I-1","AG"]
const constructionTypes = ["Wood Frame","Steel Frame","Concrete","Masonry","Pre-Fabricated","Mixed"]

function rand(min: number, max: number): number {
  return Math.random() * (max - min) + min
}
function randInt(min: number, max: number): number {
  return Math.floor(rand(min, max + 1))
}
function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function generatePropertyData(index: number) {
  const stateData = pick(states)
  const cityData = pick(stateData.cities)
  const config = pick(propertyConfigs)

  const streetNum = randInt(100, 9999)
  const streetName = pick(streetNames)
  const streetType = pick(streetTypes)
  const address = `${streetNum} ${streetName} ${streetType}`
  const name = `${config.namePrefix} at ${streetNum} ${streetName} ${streetType}`

  const price = Math.round(rand(config.priceRange[0], config.priceRange[1]) / 1000) * 1000
  const sqft = Math.round(rand(config.sqftRange[0], config.sqftRange[1]))
  const units = randInt(config.unitRange[0], config.unitRange[1])
  const bedrooms = config.bedRange[0] !== null ? randInt(config.bedRange[0]!, config.bedRange[1]!) : null
  const bathrooms = config.bathRange[0] !== null ? randInt(config.bathRange[0]!, config.bathRange[1]!) : null

  const noi = Math.round(price * rand(0.04, 0.12))
  const capRate = Math.round((noi / price) * 1000) / 10
  const cashOnCash = Math.round(rand(3, 28) * 10) / 10
  const irr = Math.round(rand(6, 35) * 10) / 10
  const grm = Math.round(rand(4, 22) * 10) / 10
  const dscr = Math.round(rand(0.7, 2.8) * 100) / 100
  const grossYield = Math.round(rand(3, 16) * 10) / 10
  const operatingExpenseRatio = Math.round(rand(20, 60) * 10) / 10
  const rehabCost = Math.round(rand(0, 200000) / 1000) * 1000
  const arv = Math.round(price * rand(1.05, 1.9))
  const equityPotential = Math.round(((arv - price) / price) * 1000) / 10
  const rentEstimate = config.category === "RESIDENTIAL" ? Math.round(rand(800, 5000)) : Math.round(noi / 12 * rand(0.8, 0.95))

  const aiScore = randInt(30, 98)
  const riskScore = randInt(8, 90)
  const growthScore = Math.round(rand(20, 95) * 10) / 10

  const mlsNumber = `MLS-${stateData.abbr}-${(index + 1).toString().padStart(6, "0")}`

  const listingStatuses: Array<"ACTIVE" | "PENDING" | "SOLD" | "OFF_MARKET"> = ["ACTIVE","ACTIVE","ACTIVE","ACTIVE","PENDING","SOLD","OFF_MARKET"]

  const numImages = randInt(3, 8)
  const shuffledImages = [...images].sort(() => Math.random() - 0.5).slice(0, numImages)

  return {
    mlsNumber,
    name,
    address,
    city: cityData.city,
    state: stateData.abbr,
    zip: pick(cityData.zips),
    county: cityData.county,
    propertyType: config.type as "SINGLE_FAMILY" | "DUPLEX" | "TRIPLEX" | "QUADPLEX" | "TOWNHOME" | "CONDO" | "MANUFACTURED" | "MULTIFAMILY_SMALL" | "MULTIFAMILY_MID" | "MULTIFAMILY_LARGE" | "OFFICE" | "RETAIL" | "MIXED_USE" | "WAREHOUSE" | "DISTRIBUTION" | "SELF_STORAGE" | "HOTEL" | "MOBILE_HOME_PARK" | "SENIOR_LIVING" | "LAND",
    category: config.category as "RESIDENTIAL" | "MULTIFAMILY" | "COMMERCIAL" | "INDUSTRIAL" | "SPECIALTY",
    listingStatus: pick(listingStatuses),
    zoning: pick(zonings),
    price,
    pricePerSqft: Math.round((price / sqft) * 100) / 100,
    noi,
    capRate,
    cashOnCash,
    irr,
    grm,
    dscr,
    grossYield,
    operatingExpenseRatio,
    rehabCost,
    arv,
    equityPotential,
    rentEstimate,
    hoaFees: config.category === "RESIDENTIAL" ? Math.round(rand(0, 500)) : null,
    sqft,
    lotSize: Math.round(sqft * rand(1.2, 6)),
    bedrooms,
    bathrooms,
    units,
    yearBuilt: randInt(1940, 2024),
    renovationYear: Math.random() > 0.6 ? randInt(2010, 2024) : null,
    constructionType: pick(constructionTypes),
    parkingCount: randInt(0, units * 2),
    occupancy: Math.round(rand(70, 100) * 10) / 10,
    latitude: cityData.lat + rand(-0.12, 0.12),
    longitude: cityData.lng + rand(-0.12, 0.12),
    daysOnMarket: randInt(0, 365),
    populationGrowth: Math.round(rand(-1, 8) * 10) / 10,
    rentGrowth: Math.round(rand(-2, 14) * 10) / 10,
    jobGrowth: Math.round(rand(-1, 10) * 10) / 10,
    medianIncome: Math.round(rand(30000, 130000)),
    crimeIndex: Math.round(rand(5, 85) * 10) / 10,
    schoolRating: Math.round(rand(2, 10) * 10) / 10,
    walkScore: randInt(10, 98),
    aiScore,
    riskScore,
    growthScore,
    insuranceRisk: Math.round(rand(5, 80) * 10) / 10,
    naturalDisasterRisk: Math.round(rand(3, 70) * 10) / 10,
    marketVolatility: Math.round(rand(8, 65) * 10) / 10,
    tenantStability: Math.round(rand(35, 98) * 10) / 10,
    vacancyTrend: Math.round(rand(-6, 6) * 10) / 10,
    opportunityZone: Math.random() > 0.75,
    floodZone: Math.random() > 0.85,
    offMarket: Math.random() > 0.65,
    images: shuffledImages,
    virtualTourUrl: Math.random() > 0.7 ? `https://my.matterport.com/show/?m=example${index}` : null,
  }
}

export function generatePriceHistory(propertyId: string, currentPrice: number) {
  const events: Array<{ propertyId: string; price: number; date: Date; event: string }> = []
  let price = Math.round(currentPrice * rand(0.7, 0.95))
  const startDate = new Date(Date.now() - randInt(180, 1095) * 86400000)

  events.push({ propertyId, price, date: startDate, event: "listed" })

  const changes = randInt(0, 4)
  for (let i = 0; i < changes; i++) {
    const dayOffset = randInt(30, 120) * (i + 1)
    const changeDate = new Date(startDate.getTime() + dayOffset * 86400000)
    if (changeDate > new Date()) break
    price = Math.round(price * rand(0.92, 1.08))
    events.push({ propertyId, price, date: changeDate, event: "price_change" })
  }

  return events
}

export function generateTaxHistory(propertyId: string, currentPrice: number) {
  const records: Array<{ propertyId: string; year: number; amount: number; assessedValue: number }> = []
  const currentYear = new Date().getFullYear()
  let assessed = Math.round(currentPrice * rand(0.6, 0.85))

  for (let y = currentYear; y >= currentYear - 4; y--) {
    records.push({
      propertyId,
      year: y,
      amount: Math.round(assessed * rand(0.008, 0.025)),
      assessedValue: assessed,
    })
    assessed = Math.round(assessed * rand(0.92, 0.98))
  }

  return records
}

export function generateComparables(propertyId: string, price: number, sqft: number) {
  const comps: Array<{ subjectId: string; address: string; price: number; sqft: number; soldDate: Date; distance: number }> = []
  const count = randInt(3, 6)

  for (let i = 0; i < count; i++) {
    comps.push({
      subjectId: propertyId,
      address: `${randInt(100, 9999)} ${pick(streetNames)} ${pick(streetTypes)}`,
      price: Math.round(price * rand(0.8, 1.2)),
      sqft: Math.round(sqft * rand(0.85, 1.15)),
      soldDate: new Date(Date.now() - randInt(30, 365) * 86400000),
      distance: Math.round(rand(0.1, 5) * 10) / 10,
    })
  }

  return comps
}

export const marketData = [
  { metro: "Austin-Round Rock", state: "TX", populationGrowth: 4.2, rentGrowth: 8.5, jobGrowth: 6.1, volatilityIndex: 35, medianPrice: 485000, avgCapRate: 5.8, medianIncome: 78000, crimeIndex: 32 },
  { metro: "Miami-Fort Lauderdale", state: "FL", populationGrowth: 3.1, rentGrowth: 11.2, jobGrowth: 4.8, volatilityIndex: 42, medianPrice: 550000, avgCapRate: 5.2, medianIncome: 62000, crimeIndex: 45 },
  { metro: "Phoenix-Mesa-Scottsdale", state: "AZ", populationGrowth: 3.8, rentGrowth: 7.9, jobGrowth: 5.5, volatilityIndex: 30, medianPrice: 395000, avgCapRate: 6.1, medianIncome: 68000, crimeIndex: 38 },
  { metro: "Nashville-Davidson", state: "TN", populationGrowth: 2.9, rentGrowth: 6.8, jobGrowth: 4.2, volatilityIndex: 28, medianPrice: 420000, avgCapRate: 5.9, medianIncome: 65000, crimeIndex: 35 },
  { metro: "Denver-Aurora", state: "CO", populationGrowth: 2.4, rentGrowth: 5.5, jobGrowth: 3.8, volatilityIndex: 32, medianPrice: 525000, avgCapRate: 5.4, medianIncome: 82000, crimeIndex: 30 },
  { metro: "Charlotte-Concord", state: "NC", populationGrowth: 3.5, rentGrowth: 7.2, jobGrowth: 5.1, volatilityIndex: 25, medianPrice: 365000, avgCapRate: 6.3, medianIncome: 64000, crimeIndex: 33 },
  { metro: "Atlanta-Sandy Springs", state: "GA", populationGrowth: 2.8, rentGrowth: 7.8, jobGrowth: 4.9, volatilityIndex: 31, medianPrice: 375000, avgCapRate: 6.2, medianIncome: 70000, crimeIndex: 42 },
  { metro: "Las Vegas-Henderson", state: "NV", populationGrowth: 3.0, rentGrowth: 8.2, jobGrowth: 4.1, volatilityIndex: 45, medianPrice: 350000, avgCapRate: 6.5, medianIncome: 58000, crimeIndex: 48 },
  { metro: "Columbus", state: "OH", populationGrowth: 1.8, rentGrowth: 4.5, jobGrowth: 3.2, volatilityIndex: 22, medianPrice: 285000, avgCapRate: 7.0, medianIncome: 60000, crimeIndex: 36 },
  { metro: "Indianapolis", state: "IN", populationGrowth: 1.5, rentGrowth: 4.2, jobGrowth: 2.8, volatilityIndex: 20, medianPrice: 255000, avgCapRate: 7.3, medianIncome: 56000, crimeIndex: 40 },
  { metro: "Oklahoma City", state: "OK", populationGrowth: 1.2, rentGrowth: 3.8, jobGrowth: 2.5, volatilityIndex: 18, medianPrice: 225000, avgCapRate: 7.8, medianIncome: 52000, crimeIndex: 42 },
  { metro: "Boise", state: "ID", populationGrowth: 3.5, rentGrowth: 6.5, jobGrowth: 4.5, volatilityIndex: 35, medianPrice: 425000, avgCapRate: 5.5, medianIncome: 62000, crimeIndex: 20 },
  { metro: "Salt Lake City", state: "UT", populationGrowth: 2.8, rentGrowth: 5.8, jobGrowth: 4.0, volatilityIndex: 28, medianPrice: 450000, avgCapRate: 5.6, medianIncome: 72000, crimeIndex: 25 },
  { metro: "Los Angeles-Long Beach", state: "CA", populationGrowth: 0.5, rentGrowth: 4.2, jobGrowth: 2.1, volatilityIndex: 40, medianPrice: 850000, avgCapRate: 4.2, medianIncome: 75000, crimeIndex: 50 },
  { metro: "San Diego-Chula Vista", state: "CA", populationGrowth: 1.2, rentGrowth: 5.5, jobGrowth: 3.0, volatilityIndex: 35, medianPrice: 780000, avgCapRate: 4.5, medianIncome: 80000, crimeIndex: 30 },
  { metro: "Seattle-Tacoma", state: "WA", populationGrowth: 2.0, rentGrowth: 4.8, jobGrowth: 3.5, volatilityIndex: 32, medianPrice: 680000, avgCapRate: 4.8, medianIncome: 95000, crimeIndex: 35 },
  { metro: "Tampa-St. Petersburg", state: "FL", populationGrowth: 3.3, rentGrowth: 9.1, jobGrowth: 4.5, volatilityIndex: 38, medianPrice: 380000, avgCapRate: 6.0, medianIncome: 58000, crimeIndex: 40 },
  { metro: "Dallas-Fort Worth", state: "TX", populationGrowth: 3.6, rentGrowth: 6.5, jobGrowth: 5.8, volatilityIndex: 27, medianPrice: 410000, avgCapRate: 5.7, medianIncome: 72000, crimeIndex: 35 },
  { metro: "Houston-The Woodlands", state: "TX", populationGrowth: 2.5, rentGrowth: 5.2, jobGrowth: 4.0, volatilityIndex: 30, medianPrice: 340000, avgCapRate: 6.0, medianIncome: 68000, crimeIndex: 45 },
  { metro: "Raleigh-Durham", state: "NC", populationGrowth: 3.8, rentGrowth: 7.5, jobGrowth: 5.5, volatilityIndex: 24, medianPrice: 395000, avgCapRate: 5.9, medianIncome: 75000, crimeIndex: 28 },
]
