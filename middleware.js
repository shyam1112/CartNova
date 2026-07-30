import { geolocation, next } from '@vercel/edge'

export const config = {
  matcher: '/((?!assets|.*\\.(?:png|jpg|jpeg|svg|ico|css|js|txt|xml|woff2?|json)).*)',
}

export default function middleware(request) {
  const cookieHeader = request.headers.get('cookie') || ''
  if (cookieHeader.includes('locale=')) {
    return next()
  }

  const { country } = geolocation(request)
  const locale = country === 'NO' ? 'no' : 'en'

  const response = next()
  response.headers.append('Set-Cookie', `locale=${locale}; Path=/; Max-Age=${60 * 60 * 24 * 365}; SameSite=Lax`)
  return response
}
