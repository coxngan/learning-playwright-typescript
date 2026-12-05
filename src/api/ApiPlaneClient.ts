import { APIRequestContext, request } from "@playwright/test";
import { ENV } from "../config/env";

    export async function createApiContext(): Promise<APIRequestContext> {
        return request.newContext({
            baseURL: ENV.baseUrl,
            extraHTTPHeaders: {
                'X-API-Key': ENV.apiKey,
                'Accept': 'application/json',
            },
        });
    }
