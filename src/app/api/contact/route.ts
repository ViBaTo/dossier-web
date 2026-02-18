import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const body = await request.json()

  // TODO: conectar con servicio de email (Resend, SendGrid, etc.)
  console.log('Contact form submission:', body)

  return NextResponse.json(
    { message: 'Mensaje recibido correctamente.' },
    { status: 200 }
  )
}
