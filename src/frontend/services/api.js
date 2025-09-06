// Frontend API service
const API_URL = 'http://localhost:8000';

export const synthesizeText = async (text) => {
    const response = await fetch(`${API_URL}/synthesize`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
    });
    return response.blob();
};
