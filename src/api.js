const API_URL = (
	process.env.REACT_APP_API_URL || "https://backend-laundry-one.vercel.app"
).replace(/\/$/, "");

export const apiUrl = (path) => `${API_URL}${path}`;