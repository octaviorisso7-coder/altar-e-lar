import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const subject = formData.get('subject') as string
    const message = formData.get('message') as string

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Todos os campos são obrigatórios' },
        { status: 400 }
      )
    }

    if (!email.includes('@')) {
      return NextResponse.json(
        { error: 'E-mail inválido' },
        { status: 400 }
      )
    }

    // TODO: Integrar com seu provedor de e-mail ou sistema de tickets
    // Exemplo: enviar e-mail para oi@altarelar.com.br com os dados do formulário

    const subjectLabels: Record<string, string> = {
      duvida: 'Dúvida sobre produto',
      pedido: 'Meu pedido',
      troca: 'Troca ou devolução',
      parceria: 'Parceria / Igreja / Evento',
      oracao: 'Pedido de oração',
      outro: 'Outro',
    }

    console.log(`[Contato] Nova mensagem de ${name} (${email}): ${subjectLabels[subject] || subject}`)
    console.log(`[Contato] Mensagem: ${message}`)

    // TODO: Enviar e-mail de confirmação para o cliente
    // TODO: Enviar notificação para equipe de suporte

    return NextResponse.json(
      { message: 'Mensagem enviada com sucesso! Responderemos em até 24h.' },
      { status: 201 }
    )
  } catch (error) {
    console.error('[Contato] Erro:', error)
    return NextResponse.json(
      { error: 'Erro interno. Tente novamente ou chame no WhatsApp.' },
      { status: 500 }
    )
  }
}