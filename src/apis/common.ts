const USER_AGENT = "weather-app/1.0"

export async function makeRequest<T>(url: string, headers: Record<string, string> = {}): Promise<T | null> {
  try {
    console.error(url, headers)
    const response = await fetch(url, {
      headers: {
        "User-Agent": USER_AGENT,
        ...headers
      }
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return (await response.json()) as T
  } catch (error) {
    console.error("Error making API request:", error);
    return null;
  }
}
