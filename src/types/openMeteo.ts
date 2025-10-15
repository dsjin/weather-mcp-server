export type TemperatureType = {
  time: string
  interval: string
  temperature_2m: number
}

export type TemperatureUnitType = {
  time: string
  interval: string
  temperature_2m: string
}

export type WeatherForcastResponseType = {
  latitude: number
  longitude: number
  generationtime_ms: number
  utc_offset_seconds: number
  timezone: string
  timezone_abbreviation: string
  elevation: number
  current_units: TemperatureUnitType,
  current: TemperatureType
}

export type GeocodingItemType = {
  id: number
  name: string
  latitude: number
  longitude: number
  elevation: number
  feature_code: string
  country_code: string
  admin1_id: number
  timezone: string
  population: number
  country_id: number
  country: string
  admin1: string
}

export type GeocodingResponseType = {
  results: GeocodingItemType[]
}
