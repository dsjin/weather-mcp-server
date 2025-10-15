import { GeocodingResponseType, WeatherForcastResponseType } from "../types/openMeteo.js"
import { makeRequest } from "./common.js"

const API_BASE = "https://api.open-meteo.com"
const GEO_API_BASE = "https://geocoding-api.open-meteo.com"

export async function getWeather(lat: number, long: number): Promise<WeatherForcastResponseType | null> {
  return await makeRequest<WeatherForcastResponseType>(`${API_BASE}/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m`)
}

export async function getLocation(city: string): Promise<GeocodingResponseType | null> {
  return await makeRequest<GeocodingResponseType>(`${GEO_API_BASE}/v1/search?name=${city}&count=10&language=en&format=json`)
}
