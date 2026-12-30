const API_URL = process.env.VITE_API_URL || '/api/';

const baseUrl = API_URL.endsWith('/') ? API_URL : `${API_URL}/`;

export const fetchHttp = async (endPoint: string, setState) => {
    try {
        const response = await fetch(`${baseUrl}${endPoint}`, {
            headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setState?.(data);
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
        throw error;
    }
};