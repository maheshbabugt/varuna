const DEFAULT_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000"

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || res.statusText)
  }
  return (await res.json()) as T
}

export const apiClient = {
  async get<T>(path: string, query?: Record<string, string | number | undefined>): Promise<T> {
    const url = new URL(path, DEFAULT_BASE_URL)
    if (query) {
      Object.entries(query).forEach(([key, value]) => {
        if (value !== undefined) {
          url.searchParams.set(key, String(value))
        }
      })
    }
    try {
      console.log("[v0] GET request to:", url.toString())
      const res = await fetch(url.toString())
      return handleResponse<T>(res)
    } catch (error) {
      console.error("[v0] API request failed:", error)
      throw new Error(`Failed to connect to backend at ${DEFAULT_BASE_URL}. Make sure the backend is running.`)
    }
  },

  async post<T>(path: string, body?: unknown): Promise<T> {
    const url = new URL(path, DEFAULT_BASE_URL)
    try {
      console.log("[v0] POST request to:", url.toString())
      const res = await fetch(url.toString(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: body ? JSON.stringify(body) : undefined,
      })
      return handleResponse<T>(res)
    } catch (error) {
      console.error("[v0] API request failed:", error)
      throw new Error(`Failed to connect to backend at ${DEFAULT_BASE_URL}. Make sure the backend is running.`)
    }
  },
}
