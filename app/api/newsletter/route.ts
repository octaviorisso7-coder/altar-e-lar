import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'E-mail inválido' },
        { status: 400 }
      )
    }

    // TODO: Integrar com seu provedor de e-mail (Mailchimp, ConvertKit, Brevo, etc.)
    // Exemplo com fetch para API externa:
    // await fetch('https://api.seuprovedor.com/subscribe', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer SUA_KEY' },
    //   body: JSON.stringify({ email, tags: ['site-altar-e-lar'] })
    // })

    console.log(`[Newsletter] Novo inscrito: ${email}`)

    return NextResponse.json(
      { message: 'Inscrição realizada com sucesso! Bem-vindo à família Altar & Lar.' },
      { status: 201 }
    )
  } catch (error) {
    console.error('[Newsletter] Erro:', error)
    return NextResponse.json(
      { error: 'Erro interno. Tente novamente.' },
      { status: 500 }
    )
  }
}