import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const body = await request.json()

  // TODO: conectar con servicio de email (Resend, SendGrid, etc.)
  console.log('Demo request submission:', body)

  return NextResponse.json(
    { message: 'Solicitud de demo recibida correctamente.' },
    { status: 200 }
  )
}
