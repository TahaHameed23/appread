import { Client, Functions, TablesDB } from 'appwrite';

import {
	PUBLIC_APPWRITE_ENDPOINT,
	PUBLIC_APPWRITE_PROJECT_ID,
	PUBLIC_DB_ID,
	PUBLIC_ARTICLES_TABLE_ID
} from '$env/static/public';

export const client = new Client()
	.setEndpoint(PUBLIC_APPWRITE_ENDPOINT)
	.setProject(PUBLIC_APPWRITE_PROJECT_ID);

export const tablesDB = new TablesDB(client);
export const functions = new Functions(client);

// Database and Collection IDs
export const DATABASE_ID = PUBLIC_DB_ID;
export const ARTICLES_TABLE_ID = PUBLIC_ARTICLES_TABLE_ID;
