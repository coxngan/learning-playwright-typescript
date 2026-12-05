import { APIRequestContext } from "@playwright/test";
import { ENV } from "../config/env";

export async function getProjects(
    request: APIRequestContext,
    params?: Record<string,string | number | boolean>
) {
    return request.get(`/api/v1/workspaces/${ENV.workspaceSlug}/projects/`,{
        params,
    })
}

export async function getProjectDetail(
    request: APIRequestContext,
    projectId: string
) {
    return request.get(`/api/v1/workspaces/${ENV.workspaceSlug}/projects/${projectId}`)
}

export async function createProject(
    request: APIRequestContext,
    payload: Record<string, string | number | boolean>
) {
    return request.post(
        `/api/v1/workspaces/${ENV.workspaceSlug}/projects/`,
        { 
            data: payload 
        }
    )
}
export async function deleteProject(
    request: APIRequestContext,
    projectId: string
) {
    return request.delete(`/api/v1/workspaces/${ENV.workspaceSlug}/projects/${projectId}`)
}