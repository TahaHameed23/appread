import { Client, Functions, TablesDB } from 'appwrite';
import { PUBLIC_APPWRITE_ENDPOINT, PUBLIC_APPWRITE_PROJECT_ID } from '$env/static/public';

export const client = new Client()
	.setEndpoint(PUBLIC_APPWRITE_ENDPOINT)
	.setProject(PUBLIC_APPWRITE_PROJECT_ID);

export const tablesDB = new TablesDB(client);
export const functions = new Functions(client);

// Database and Collection IDs
export const DATABASE_ID = 'appread-db';
export const CAPSULES_TABLE_ID = 'articles';
