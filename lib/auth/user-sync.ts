import 'server-only';
import { db } from '@/lib/db';
import { users } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import type { User } from '@/lib/db/schema';

/**
 * Synchronizes an Auth0 user with the database.
 * If the user doesn't exist, creates a new record.
 * Returns the internal user record.
 * 
 * @param auth0User - The Auth0 user object from the session (must have 'sub' property)
 * @returns The internal user record from the database
 */
export async function syncUser(auth0User: { sub: string }): Promise<User> {
  const auth0Id = auth0User.sub;

  if (!auth0Id) {
    throw new Error('Auth0 user must have a "sub" property');
  }

  // Try to find existing user
  const existingUser = await db
    .select()
    .from(users)
    .where(eq(users.auth0Id, auth0Id))
    .limit(1);

  if (existingUser.length > 0) {
    return existingUser[0];
  }

  // User doesn't exist, create it
  // Use onConflictDoNothing to handle race conditions
  const newUsers = await db
    .insert(users)
    .values({
      auth0Id,
      // id, createdAt, and updatedAt have defaults
    })
    .onConflictDoNothing({ target: users.auth0Id })
    .returning();

  // If insert was successful, return the new user
  if (newUsers.length > 0) {
    return newUsers[0];
  }

  // If we get here, another request created the user between our check and insert
  // Fetch it again
  const user = await db
    .select()
    .from(users)
    .where(eq(users.auth0Id, auth0Id))
    .limit(1);

  if (user.length === 0) {
    throw new Error('Failed to create or retrieve user');
  }

  return user[0];
}
