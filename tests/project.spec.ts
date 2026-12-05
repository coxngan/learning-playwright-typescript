import { test, expect, Locator, APIRequestContext } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';
import { createProject, deleteProject } from '../src/api/ProjectsApi';
import { ENV } from '../src/config/env';
import { createApiContext } from '../src/api/ApiPlaneClient';


let projectId: string;
let dashboard: DashboardPage;
let apiContext: APIRequestContext;

test.beforeAll('Create Project', async () => {
    apiContext = await createApiContext();

    const payload = { 
        name : 'FEATURE XX098',
        identifier : 'XX098'
    };
    const newProject = await createProject(apiContext,payload);
    expect(newProject.ok()).toBeTruthy();
    const porjectResponse = await newProject.json();
    projectId=porjectResponse.id;
    console.log('project sucessfully created')
    console.log(projectId)

}) 

test.beforeEach(async ({page}) => {
    dashboard = await new LoginPage(page).loginAs(ENV.credUsername,ENV.credPass);
})

test('New project should appears in project navbar', async ({page}) => {
    dashboard.navigateTo('Projects','FEATURE XX098');
    const projectContainer: Locator = await dashboard.getMenuLink('Projects','FEATURE XX098');
    await expect(projectContainer
        .locator('..').locator('..').locator('..')
        .getByRole('link',{name:'Work Items'})).toBeVisible();
})

test.afterAll(async () => {
    
    console.log(projectId);
    const deleteRequest = await deleteProject(apiContext,projectId);
    expect(deleteRequest.ok()).toBeTruthy();
    console.log('project sucessfully deleted')
    await apiContext?.dispose();
})