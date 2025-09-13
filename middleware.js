import { NextResponse } from 'next/server'
export function middleware(req) {
  console.log('🔥 Middleware Is Working!')
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next).*)'], // Match Everything Except Next Assets
}

// export function middleware(req) {
//   // Get Request Url
//   const url = req.nextUrl
//   const pathname = url.pathname
//   console.log("8888");
  

//   // Case 1: /customer/*
//   if (pathname.startsWith('/customer')) {
//     // Redirect To New Domain
//     return NextResponse.redirect(`https://app.braintest.ir`, 301)
//   }

//   // Case 2: /record/*
//   if (pathname.startsWith('/record')) {
//     // Split Path Into Segments
//     const segments = pathname.split('/').filter(Boolean) // Remove Empty Segments
//     const args = segments.slice(1) // Remove 'record' Part

//     // If More Than 2 Args -> 404
//     if (args.length > 2) {
//       return NextResponse.json({ error: 'Not Found' }, { status: 404 })
//     }

//     // If 1 Arg -> Treat As Token
//     if (args.length === 1) {
//       const token = args[0]
//       return NextResponse.redirect(
//         `https://app.braintest.ir/quiz/0?token=${token}`,
//         301
//       )
//     }

//     // If 2 Args -> Check First Arg
//     if (args.length === 2) {
//       const [arg1, arg2] = args
//       if (arg1 === 'roadmap') {
//         return NextResponse.redirect(
//           `https://app.braintest.ir/record/0?token=${arg2}`,
//           301
//         )
//       } else {
//         // Otherwise Return 404
//         return NextResponse.json({ error: 'Not Found' }, { status: 404 })
//       }
//     }
//   }

//   // Default: Continue
//   return NextResponse.next()
// }

// // Config To Run Middleware On All Paths
// export const config = {
//   matcher: ['/customer','/customer/:path*', '/record/:path*'],
// }