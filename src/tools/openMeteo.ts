import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { getLocation, getWeather } from "../apis/openMeteo.js"
import z from 'zod'

export default (server: McpServer) => {
  server.tool(
    'get_location',
    'Get Location (Latitude, Longitude) by city',
    {
      city: z.string().describe('City in English')
    },
    async ({
      city
    }) => {
      const response = await getLocation(city)
      if (!response) {
        return {
          content: [
            {
              type: "text",
              text: "Failed to retrieve geo code data"
            },
          ],
        }
      }
      if (response.results.length === 0) {
        return {
          content: [
            {
              type: "text",
              text: `${city} not found`
            },
          ],
        }
      }
      return {
        content: [
          {
            type: "text",
            text: [
              `latitude: ${response.results[0].latitude}`,
              `longitude: ${response.results[0].longitude}`
            ].join('\n')
          },
        ],
      }
    }
  )
  server.tool(
    'get_weather',
    'Get weather by Latitude, Logitude in celsius unit',
    {
      latitude: z.number().min(-90).max(90).describe("Latitude of the location"),
      longitude: z
        .number()
        .min(-180)
        .max(180)
        .describe("Longitude of the location")
    },
    async ({
      latitude,
      longitude
    }) => {
      const response = await getWeather(latitude, longitude)
      if (!response) {
        return {
          content: [
            {
              type: "text",
              text: "Failed to retrieve weather data"
            },
          ],
        }
      }
      return {
        content: [
          {
            type: "text",
            text: [
              `currentTemperature: ${response.current.temperature_2m}${response.current_units.temperature_2m}`
            ].join('\n')
          },
        ],
      }
    }
  )
}

