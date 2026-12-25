# Data dictionary — `tract_analysis.geojson`

One feature per 2020 census tract (2,325), WGS84 (EPSG:4326) polygons, coordinates rounded to 4 decimals (~11 m).
Join key: `areaId` (= `feature.id`, 11-digit GEOID string). `null` = not available (never zero). All values verified.

| Field | Type / units | Source · period | Meaning | Non-null | Range |
| --- | --- | --- | --- | --- | --- |
| `areaId` | text | NYC Open Data 2020 tracts | 11-digit census tract GEOID (join key) | 2325 | — |
| `benchmarkedBuildings` | count | LL84 2024 | Buildings in tract | 2325 | 0 – 554 |
| `benchmarkedKwh` | kWh | LL84 2024 | Electricity, all benchmarked buildings | 2325 | 0 – 4.21e+08 |
| `benchmarkedKwhPerKm2` | kWh/km² | LL84 2024 | Electricity density | 2324 | 0 – 2.43e+09 |
| `birdFallIndex2013` | 0–1 | Fall light × tall × green | Comparable across years | 2325 | 0 – 0.928 |
| `birdFallIndex2025` | 0–1 | same |  | 2325 | 0 – 0.93 |
| `birdLightHotSpot` | category | Gi* | Hot/cold spot of index | 2325 | — |
| `birdLightIndex` | 0–1 | Light × tall × green | Bird–light conflict screening index | 2325 | 0 – 0.93 |
| `birdRiskChangeHotSpot` | category | Gi* | Hot/cold spot of fall risk change | 2325 | — |
| `changedGroundPct` | % | Satellite Embedding | Pixels with similarity < 0.75 | 2325 | 0 – 28.6 |
| `commercialAreaSqft` | sq ft | PLUTO 26v2 | Commercial floor area | 2325 | 0 – 2.42e+07 |
| `commercialSharePct` | % | PLUTO 26v2 | Commercial share of floor area | 2325 | 0 – 100 |
| `dayburning2013` | count | NYC 311 | Daytime-burning streetlight reports | 2325 | 0 – 31 |
| `dayburning2025` | count | NYC 311 |  | 2325 | 0 – 5 |
| `depressionPct2025` | % adults | CDC PLACES 2025 | Depression | 2231 | 9.5 – 27.4 |
| `emergingHotSpot` | category | Emerging Hot Spot Analysis | ArcGIS Pro category | 2325 | — |
| `fallLight2013` | nW/cm²/sr | VNP46A2 Sep–Oct | Fall migration light | 2325 | 2.5 – 358 |
| `fallLight2025` | nW/cm²/sr | same |  | 2325 | 3.6 – 419 |
| `groundChange2017_2025` | 0–2 | Satellite Embedding | 1 − cosine similarity 2017 vs 2025 | 2325 | 0.015 – 0.227 |
| `gwrCommercialCoef` | std. coef | GWR | Local effect of commercial area | 2325 | -0.088 – 0.37 |
| `gwrLocalR2` | 0–1 | GWR | Local fit | 2325 | 0.004 – 0.852 |
| `gwrPopulationCoef` | std. coef | GWR | Local effect of population | 2325 | -0.497 – 0.354 |
| `gwrStrongestDriver` | category | GWR | commercial / population / vegetation | 2325 | — |
| `gwrVegetationCoef` | std. coef | GWR | Local effect of NDVI | 2325 | -0.432 – 0.34 |
| `hlBirdHotSpot` | flag | See FINDINGS.md | Story highlight flag | 2325 | true/false |
| `hlBirdRiskRising` | flag | See FINDINGS.md | Story highlight flag | 2325 | true/false |
| `hlCommercialBrightened` | flag | See FINDINGS.md | Story highlight flag | 2325 | true/false |
| `hlGreenBrightened` | flag | See FINDINGS.md | Story highlight flag | 2325 | true/false |
| `hlGroundChangedBrightened` | flag | See FINDINGS.md | Story highlight flag | 2325 | true/false |
| `hlHotAndBright` | flag | See FINDINGS.md | Story highlight flag | 2325 | true/false |
| `hlLightsOutPriority` | flag | See FINDINGS.md | Story highlight flag | 2325 | true/false |
| `hlOverLit` | flag | See FINDINGS.md | Story highlight flag | 2325 | true/false |
| `hlPovertyBrightened` | flag | See FINDINGS.md | Story highlight flag | 2325 | true/false |
| `incomeQuintile` | 1–5 | ACS 2020–24 | Income fifth, 1 = lowest | 2198 | 1 – 5 |
| `landscapeCluster` | 0–7 | k-means | Cluster id | 2325 | 0 – 7 |
| `landscapeType` | category | k-means on embeddings | AI land type | 2325 | — |
| `light` | nW/cm²/sr, array[13] | VNP46A2 Apr–Oct median, 2013…2025 | Mean radiance per year (index 0 = 2013) | 2325 | — |
| `lightChange2017_2025Pct` | % | VNP46A2 | Same window as embeddings | 2325 | -42.7 – 82.3 |
| `lightChangeClass` | category | ±10% | brighter / dimmer / similar | 2325 | — |
| `lightChangePct` | % | VNP46A2 | Light change 2013→2025 | 2325 | -46.9 – 93 |
| `lightTrespass2013` | count | NYC 311 | Light-trespass complaints | 2325 | 0 – 9 |
| `lightTrespass2025` | count | NYC 311 |  | 2325 | 0 – 15 |
| `lightTrespassPer10k2013` |  |  |  | 2241 | 0 – 38.1 |
| `lightTrespassPer10k2025` |  |  |  | 2211 | 0 – 43.4 |
| `lightVsPredicted` | ratio | Random forest | Observed ÷ predicted (≥1.5 = over-lit) | 2325 | 0.12 – 4.88 |
| `lightsOutPriority` | 0–1 | Over-lit × bird risk × light | Priority index | 2325 | 0 – 0.971 |
| `linknycKiosks` | count | LinkNYC | Live kiosks in tract | 2325 | 0 – 21 |
| `lst2013` | °C | Landsat 8 ST, Jun–Aug 2013 | Surface temperature | 2325 | 24.8 – 46.1 |
| `lst2025` | °C | Landsat 8 ST, Jun–Aug 2025 | Surface temperature | 2325 | 26.1 – 43.8 |
| `lstChange` | °C | Landsat 8 | Weather-driven; not a trend | 2325 | -8.7 – 2.6 |
| `medianIncome` | USD (2024) | ACS 2020–24 | Median household income | 2199 | 1.11e+04 – 2.5e+05 |
| `medianIncome2014` | USD (2014) | ACS 2010–14, crosswalked | Median household income | 2269 | 9.33e+03 – 2.5e+05 |
| `medianIncome2014Real` |  |  |  | 2269 | 1.24e+04 – 3.31e+05 |
| `mentalDistressPct2014` | % adults | CDC 500 Cities | Frequent mental distress | 2276 | 5.8 – 23.8 |
| `mentalDistressPct2025` | % adults | CDC PLACES 2025 | Frequent mental distress | 2231 | 6.2 – 29.1 |
| `name` | text |  | Display label | 2325 | — |
| `ndvi2013` | NDVI | Landsat 8, Jun–Aug 2013 | Vegetation | 2325 | 0.058 – 0.797 |
| `ndvi2025` | NDVI | Landsat 8, Jun–Aug 2025 | Vegetation | 2325 | 0.075 – 0.784 |
| `ndviChange` | NDVI | Landsat 8 | 2025 − 2013 | 2325 | -0.178 – 0.122 |
| `ndviChangeHotSpot` | category | Gi* | Hot/cold spot of vegetation change | 2325 | — |
| `nearbyGreenPct` | % | WorldCover, tract + 7 nearest | Green share nearby | 2325 | 0.5 – 66.7 |
| `nightFelonies2013` | count | NYPD, 8 PM–5 AM | Night felonies | 2325 | 0 – 269 |
| `nightFelonies2025` | count | NYPD, 8 PM–5 AM | Night felonies | 2325 | 0 – 231 |
| `nightFelonyChangePct` | % | NYPD | Null if < 10 in 2013 | 1716 | -84.9 – 594 |
| `nightFelonyRatePer1k2013` |  |  |  | 2241 | 0 – 191 |
| `nightFelonyRatePer1k2025` | per 1,000 residents | NYPD 2025 | Null if < 500 residents | 2213 | 0 – 158 |
| `officeAreaSqft` | sq ft | PLUTO 26v2 | Office floor area | 2325 | 0 – 1.84e+07 |
| `pop2014` | people | ACS 2010–14, crosswalked | Population | 2325 | 0 – 1.67e+04 |
| `pop2024` | people | ACS 2020–24 | Population | 2325 | 0 – 1.7e+04 |
| `popChangePct` | % | ACS | Population change | 2273 | -100 – 2.34e+03 |
| `popDensity2014` |  |  |  | 2324 | 0 – 8.78e+04 |
| `popDensity2024` |  |  |  | 2324 | 0 – 1.13e+05 |
| `povertyChangePts` | pct. points | ACS | Poverty change | 2236 | -39.6 – 89.3 |
| `povertyPct` | % | ACS 2020–24 | Population below poverty | 2239 | 0 – 100 |
| `povertyPct2014` | % | ACS 2010–14, crosswalked | Poverty | 2283 | 0 – 100 |
| `predictedLight` | nW/cm²/sr | Random forest (out-of-fold) | Expected light from built environment | 2325 | 11.5 – 148 |
| `realIncomeChangePct` | % | ACS, CPI-U | Real income change | 2198 | -76.4 – 329 |
| `retailAreaSqft` | sq ft | PLUTO 26v2 | Retail floor area | 2325 | 0 – 3.39e+06 |
| `shortSleepPct2014` | % adults | CDC 500 Cities (BRFSS 2014), crosswalked | Sleep < 7 h | 2276 | 25.3 – 55.2 |
| `shortSleepPct2025` | % adults | CDC PLACES 2025 release | Sleep < 7 h | 2231 | 23.7 – 54.8 |
| `springLight2013` | nW/cm²/sr | VNP46A2 Apr 15–May 31 | Spring migration light | 2325 | 3 – 362 |
| `springLight2025` | nW/cm²/sr | same |  | 2325 | 3.8 – 415 |
| `status` | text |  | verified / sample | 2325 | — |
| `tallBuildingsPerKm2` | per km² | PLUTO ≥10 floors | Tall building density | 2325 | 0 – 511 |
| `trend` | category | Mann-Kendall p<0.05 | Increasing / Decreasing / No significant trend | 2325 | — |
| `trendP` | p-value | Mann-Kendall | Trend significance | 2325 | 0 – 1 |
| `trendPctPerYear` | % per year | Sen's slope, 2013–2025 | Trend relative to 2013–2015 level | 2325 | -4.76 – 6.96 |
| `waterLight2013` | nW/cm²/sr | VNP46A2 over JRC water ≤500 m | Null if no water nearby | 748 | 2.9 – 175 |
| `waterLight2025` | nW/cm²/sr | same |  | 748 | 3.6 – 149 |
| `waterLightChangePct` | % | same |  | 748 | -30.4 – 238 |

## Other files

| File | Geometry | Features | Key fields |
| --- | --- | --- | --- |
| `areas.geojson` | MultiPolygon | 2325 | `areaId`, `name`, `borough`, `nta` |
| `tract_analysis.geojson` | MultiPolygon | 2325 | `areaId`, `name`, `status`, `light`, `trendPctPerYear`, `trendP`, `trend`, `emergingHotSpot` |
| `change_hotspots.geojson` | MultiPolygon | 2325 | `areaId`, `name`, `changePct`, `giZ`, `hotspot`, `status` |
| `population.geojson` | MultiPolygon | 2325 | `areaId`, `name`, `population`, `landAreaKm2`, `popDensityKm2`, `status` |
| `green_cover.geojson` | MultiPolygon | 2325 | `areaId`, `name`, `greenPct`, `treePct`, `status` |
| `parks.geojson` | MultiPolygon | 864 | `name`, `acres`, `type`, `borough` |
| `parks_light.geojson` | MultiPolygon | 101 | `name`, `acres`, `type`, `borough`, `light2013`, `light2025`, `changePct`, `status` |
| `linknyc_kiosks.geojson` | Point | 2244 | `kioskType` |
| `light_complaints.geojson` | Point | 1982 | `type`, `year` |
| `buildings_energy.geojson` | Point | 29084 | `use`, `useDetail`, `kwh`, `bbl` |
| `measurements.json` | table | 30,225 rows | `areaId`, `year`, `value`, `validCoverageFraction`, `status` |
| `story_charts.json` | table | — | chart-ready numbers, highlight counts, correlation table |
| `styles.json` | — | 30 layers | MapLibre paint, legend, date chip per layer |
| `manifest.json` | — | 13 years, 24 overlays | units, scale, bounds, sources, limitations |
| `light_<year>.png` | raster | 13 images | 2048×2039, EPSG:3857 stretch, corners in manifest |

CRS: GeoJSON in WGS84 lon/lat (RFC 7946); light PNGs rendered in Web Mercator (EPSG:3857) with lon/lat corners for MapLibre image sources.
