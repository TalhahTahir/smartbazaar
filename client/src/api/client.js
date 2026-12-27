const baseUrl = import.meta.env.VITE_API_URL
if (!baseUrl) {
    throw new Error("VITE_API_URL is missing !!");
}

export const getHealth = async () => {
    const response = await fetch(`${baseUrl}/health`);

    if (!response.ok) {
        throw new Error(`Health check failed: ${response.status}`)
    }
    return await response.json()
}