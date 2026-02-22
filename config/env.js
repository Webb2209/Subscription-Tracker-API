import { config } from "dotenv";

// Call config() only once
config({ path: `.env.${process.env.NODE_ENV || 'development'}.local` });

export const { 
    PORT, 
    NODE_ENV,
    DB_URI,
    JWT_SECRET, 
    JWT_EXPIRES_IN,
    ARCJET_ENV, 
    ARCJET_KEY,
    QSTASH_TOKEN, 
    QSTASH_URL,
    SERVER_URL // Add this line
} = process.env;