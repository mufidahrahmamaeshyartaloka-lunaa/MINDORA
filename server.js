
import { Hono } from 'hono'

const app = new Hono()

let userMemory = { name: null }

app.post('/api/chat', async (c) => {
  const body = await c.req.json()
  const message = body.message
    ? body.message.toLowerCase().trim()
    : ''

  const text = message
  let reply = 'Terima kasih sudah mengirim pesan! Aku MINDORA. Ada yang ingin kamu tanyakan?'

  if (text.startsWith('namaku ')) {
    userMemory.name = message.substring(7).trim()
    userMemory.name = userMemory.name.charAt(0).toUpperCase() + userMemory.name.slice(1)
    reply = `Salam kenal, ${userMemory.name}! Ada yang bisa aku bantu?`

  } else if (text.startsWith('nama saya ')) {
    userMemory.name = message.substring(10).trim()
    userMemory.name = userMemory.name.charAt(0).toUpperCase() + userMemory.name.slice(1)
    reply = `Salam kenal, ${userMemory.name}! Ada yang bisa aku bantu?`

  } else if (
    text.includes('siapa namaku') ||
    text.includes('siapa nama saya')
  ) {
    reply = userMemory.name
      ? `Namamu adalah ${userMemory.name}!`
      : 'Aku belum tahu namamu. Siapa namamu?'

  } else if (text.includes('halo') || text.includes('hai')) {
    reply = 'Halo! Selamat datang di MINDORA. Ada yang bisa aku bantu?'

  } else if (
    text.includes('siapa namamu') ||
    text.includes('nama kamu')
  ) {
    reply = 'Namaku MINDORA, asisten virtual yang siap membantu kamu!'

  } else if (text.includes('belajar')) {
    reply = 'Tentu! Aku bisa membantumu belajar. Materi apa yang ingin kamu pelajari?'

  } else if (
    text.includes('terima kasih') ||
    text.includes('terimakasih') ||
    text.includes('makasih')
  ) {
    reply = 'Sama-sama! Senang bisa membantu kamu.'
  }

  return c.json({ reply })
})

export default app
