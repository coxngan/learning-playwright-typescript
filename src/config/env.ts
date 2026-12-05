import dotenv from 'dotenv';

dotenv.config();

export const ENV = {
    baseUrl: process.env.PLANE_BASE_URL || '',
    apiKey: process.env.PLANE_API_KEY || '',
    workspaceSlug: process.env.PLANE_WORKSPACE_SLUG || '',
    credUsername: process.env.CRED_USERNAME || '',
    credPass: process.env.CRED_PASS || '',
    
};