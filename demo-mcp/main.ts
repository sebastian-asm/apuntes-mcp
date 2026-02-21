import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'

const server = new McpServer({
  name: 'Demo MCP Server',
  version: '1.0.0'
})

// Las heramientas le permiten al LLM realizar acciones a través del servidor
server.registerTool(
  'fetch-weather',
  {
    description: 'Obtener el clima actual de una ciudad',
    inputSchema: {
      city: z.string().describe('Nombre de la ciudad')
    }
  },
  async ({ city }: { city: string }) => {
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
    const data = await response.json()

    if (data?.results?.length === 0) {
      return {
        content: [
          {
            type: 'text' as const,
            text: `No se encontró información para la ciudad ${city}`
          }
        ]
      }
    }

    const { latitude, longitude } = data.results[0]
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    )
    const weatherData = await weatherResponse.json()

    // Al entregarle el json completo de la respuesta la IA podrá decidir qué información mostrar y cómo formatearla
    return {
      content: [
        {
          type: 'text' as const,
          text: JSON.stringify(weatherData, null, 2)
        }
      ]
    }
  }
)

const transport = new StdioServerTransport()
await server.connect(transport)
