const DEFAULT_API_URL = "http://localhost:5000";
const DEFAULT_APP_URL = "http://localhost:5173";

export const API_URL = import.meta.env.VITE_API_URL || DEFAULT_API_URL;
export const APP_URL = import.meta.env.VITE_APP_URL || DEFAULT_APP_URL;
