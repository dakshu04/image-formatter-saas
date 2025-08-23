import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server';

// const isPublicRoute = createRouteMatcher([
//     "/sign-up",
//     "/sign-in",
//     "/",
//     "/home"
// ])

// const isPublicApiRoute = createRouteMatcher([
//     "/api/videos"
// ])


// export default clerkMiddleware(async (auth, req) => {
//     const {userId} = await auth();
//     const currentUrl = new URL(req.url);
//     const isAccessingDashboard = currentUrl.pathname === "/home"
//     const isApiRequest = currentUrl.pathname.startsWith("/api")

//     if(userId && isPublicRoute(req) && !isAccessingDashboard) {
//         return NextResponse.redirect(new URL("/home", req.url))
//     }

//     //not logged in
//     if(!userId) {
//         // if the user is not logged in and trying to access a protected route
//         if(!isPublicRoute(req) && !isPublicApiRoute(req)) {
//             return NextResponse.redirect(new URL("/sign-in", req.url))
//         }

//         //if the request is for a protected API and the user is not logged in
//         if(isApiRequest && !isPublicApiRoute(req)) {
//             return NextResponse.redirect(new URL("/sign-in", req.url))
//         }
//     }
//     return NextResponse.next()
// })

const isPublicRoute = createRouteMatcher([
    "/",                // Landing page
    "/sign-in(.*)",     // Clerk sign in
    "/sign-up(.*)",     // Clerk sign up
])

export default clerkMiddleware(async (auth, req) => {
  if (!isPublicRoute(req)) {
    await auth.protect()
  }
})


export const config = {
    matcher: [
        // Skip Next.js internals and all static files, unless found in search params
        '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
        // Always run for API routes
        '/(api|trpc)(.*)',
    ],
}
