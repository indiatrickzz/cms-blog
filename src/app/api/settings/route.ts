import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { defaultSettings, type SiteSettings } from '@/lib/settings-types'

const COOKIE_NAME = 'blogSettings'
const MAX_AGE = 60 * 60 * 24 * 30 // 30 days

export async function GET() {
  try {
    const cookieStore = await cookies()
    const settingsCookie = cookieStore.get(COOKIE_NAME)
    
    let settings = defaultSettings
    
    if (settingsCookie) {
      try {
        const savedSettings = JSON.parse(settingsCookie.value)
        settings = { ...defaultSettings, ...savedSettings }
      } catch (error) {
        console.error('Error parsing settings cookie:', error)
      }
    }
    
    return NextResponse.json(settings)
  } catch (error) {
    console.error('Error in GET /api/settings:', error)
    return NextResponse.json(defaultSettings, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const cookieStore = await cookies()
    
    // Merge with default settings
    const settings: SiteSettings = { ...defaultSettings, ...body }
    
    // Set cookie
    cookieStore.set(COOKIE_NAME, JSON.stringify(settings), {
      maxAge: MAX_AGE,
      path: '/',
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production'
    })
    
    return NextResponse.json(settings)
  } catch (error) {
    console.error('Error in POST /api/settings:', error)
    return NextResponse.json({ error: 'Failed to save settings' }, { status: 500 })
  }
}

export async function DELETE() {
  try {
    const cookieStore = await cookies()
    cookieStore.delete(COOKIE_NAME)
    
    return NextResponse.json(defaultSettings)
  } catch (error) {
    console.error('Error in DELETE /api/settings:', error)
    return NextResponse.json({ error: 'Failed to reset settings' }, { status: 500 })
  }
}
