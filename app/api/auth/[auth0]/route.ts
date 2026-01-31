import { auth0 } from '@/lib/auth0';
import { syncUser } from '@/lib/auth/user-sync';
import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const searchParams = request.nextUrl.searchParams;
  
  // Check if this is a callback route
  const isCallback = pathname.includes('/callback') || searchParams.has('code');
  
  console.log('[Auth0 Route]', {
    pathname,
    isCallback,
    hasCode: searchParams.has('code'),
  });
  
  // Delegate to Auth0 middleware for route handling
  const response = await auth0.middleware(request);
  
  // After callback, sync user to database
  if (isCallback) {
    console.log('[Auth0 Route] Callback detected, syncing user...');
    
    // Wait a bit for the session to be saved, then sync
    // We do this asynchronously so we don't block the response
    (async () => {
      try {
        // Give the session time to be saved
        await new Promise(resolve => setTimeout(resolve, 200));
        
        const session = await auth0.getSession();
        console.log('[Auth0 Route] Session check:', {
          hasSession: !!session,
          hasUser: !!session?.user,
          hasSub: !!session?.user?.sub,
          sub: session?.user?.sub,
        });
        
        if (session?.user?.sub) {
          console.log('[Auth0 Route] Syncing user with auth0Id:', session.user.sub);
          const user = await syncUser(session.user);
          console.log('[Auth0 Route] User synced successfully:', {
            id: user.id,
            auth0Id: user.auth0Id,
          });
        } else {
          console.warn('[Auth0 Route] No session or user.sub found after callback');
        }
      } catch (error) {
        console.error('[Auth0 Route] Failed to sync user to database:', error);
        if (error instanceof Error) {
          console.error('[Auth0 Route] Error details:', error.message, error.stack);
        }
      }
    })();
  }
  
  return response;
}
