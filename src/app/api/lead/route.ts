import { NextRequest, NextResponse } from 'next/server'

// Telegram Bot Configuration
// To set up: Create a bot via @BotFather and get the token
// Add the bot to a group/channel or use it to send messages to a specific chat_id
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || 'YOUR_BOT_TOKEN'
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || 'YOUR_CHAT_ID'

interface LeadData {
  name: string
  phone: string
  service?: string
  message?: string
}

async function sendToTelegram(data: LeadData): Promise<boolean> {
  const text = `
🔔 *НОВА ЗАЯВКА З САЙТУ*

👤 *Ім'я:* ${data.name}
📱 *Телефон:* ${data.phone}
${data.service ? `🔧 *Послуга:* ${data.service}` : ''}
${data.message ? `📝 *Проблема:* ${data.message}` : ''}

⏰ *Час:* ${new Date().toLocaleString('uk-UA', { 
  timeZone: 'Europe/Kiev',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
})}

_Швидко передзвоніть клієнту!_
`.trim()

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: text,
          parse_mode: 'Markdown',
          disable_web_page_preview: true,
        }),
      }
    )

    const result = await response.json()
    return result.ok === true
  } catch (error) {
    console.error('Telegram API error:', error)
    return false
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as LeadData
    
    // Validate required fields
    if (!body.name || !body.phone) {
      return NextResponse.json(
        { error: 'Ім\'я та телефон обов\'язкові' },
        { status: 400 }
      )
    }

    // Validate phone format (basic Ukrainian phone validation)
    const phoneRegex = /^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,4}[-\s\.]?[0-9]{1,9}$/
    if (!phoneRegex.test(body.phone.replace(/\s/g, ''))) {
      return NextResponse.json(
        { error: 'Невірний формат телефону' },
        { status: 400 }
      )
    }

    // Send to Telegram
    const telegramSent = await sendToTelegram(body)

    // Log the lead (for backup/monitoring)
    console.log('[LEAD]', {
      timestamp: new Date().toISOString(),
      name: body.name,
      phone: body.phone,
      service: body.service,
      message: body.message,
      telegramSent
    })

    if (telegramSent) {
      return NextResponse.json({ 
        success: true, 
        message: 'Заявку успішно відправлено' 
      })
    } else {
      // Still return success if we logged it, but note Telegram issue
      console.warn('Telegram notification failed, but lead was logged')
      return NextResponse.json({ 
        success: true, 
        message: 'Заявку прийнято. Очікуйте дзвінка.',
        warning: 'Telegram notification pending'
      })
    }
  } catch (error) {
    console.error('Lead processing error:', error)
    return NextResponse.json(
      { error: 'Помилка обробки заявки' },
      { status: 500 }
    )
  }
}

// Handle OPTIONS for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}
