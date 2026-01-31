import 'server-only';
import { auth0 } from '@/lib/auth0';
import { syncUser } from './user-sync';
import type { User } from '@/lib/db/schema';

/**
 * Ensures the current authenticated user exists in the database.
 * Gets the Auth0 session and synchronizes the user record.
 * 
 * @returns The internal user record, or null if not authenticated
 */
export async function ensureUser(): Promise<User | null> {
  const session = await auth0.getSession();
  
  if (!session?.user?.sub) {
    return null;
  }

  try {
    return await syncUser(session.user);
  } catch (error) {
    console.error('Failed to ensure user exists:', error);
    throw error;
  }
}
