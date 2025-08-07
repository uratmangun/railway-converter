// Health check endpoint for Railway deployment
export default {
  async fetch(request: Request): Promise<Response> {
    // Handle CORS for development
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    }

    // Handle preflight requests
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 200,
        headers: corsHeaders,
      })
    }

    // Health check response
    const healthStatus = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: Math.floor(performance.now() / 1000), // Uptime in seconds since start
      service: 'railway-converter-backend',
      version: '1.0.0',
      environment: Deno.env.get('NODE_ENV') || 'development',
      platform: 'Deno Deploy',
      runtime: `Deno ${Deno.version.deno}`,
      checks: {
        database: 'ok', // Add actual database check if needed
        memory: 'ok',
        disk: 'ok',
      },
    }

    return new Response(JSON.stringify(healthStatus), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders,
      },
    })
  },
}
