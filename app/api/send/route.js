import { sendMail } from '@/lib/mailer';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const requestsByIp = new Map();

function tooManyRequests(ip) {
  const now = Date.now();
  const recent = (requestsByIp.get(ip) || []).filter((time) => now - time < 10 * 60 * 1000);
  recent.push(now);
  requestsByIp.set(ip, recent);
  return recent.length > 5;
}

function clean(value, maxLength) {
  return String(value ?? '').trim().slice(0, maxLength);
}

function makeLetter(data) {
  if (data.type === 'contact') {
    const name = clean(data.name, 100);
    const contact = clean(data.contact, 200);
    const topic = clean(data.topic, 100) || 'Інше';
    const message = clean(data.message, 5000);
    if (!name || !contact || !message) return null;

    return {
      subject: `Рідний край: ${topic}`,
      text: `Ім'я: ${name}\nКонтакт: ${contact}\nТема: ${topic}\n\n${message}`,
      replyTo: emailPattern.test(contact) ? contact : undefined,
    };
  }

  if (data.type === 'story') {
    const story = clean(data.story, 2000);
    if (!story) return null;

    return { subject: 'Рідний край: нова історія з головної сторінки', text: story };
  }

  return null;
}

function error(message, status) {
  return Response.json({ ok: false, error: message }, { status });
}

export async function POST(request) {
  const data = await request.json().catch(() => null);
  if (!data) return error('Неправильні дані форми.', 400);

  if (data.website) return Response.json({ ok: true });

  const letter = makeLetter(data);
  if (!letter) return error('Заповніть, будь ласка, усі поля.', 400);

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  if (tooManyRequests(ip)) return error('Забагато повідомлень. Спробуйте трохи пізніше.', 429);

  try {
    await sendMail(letter);
    return Response.json({ ok: true });
  } catch (err) {
    console.error('Помилка надсилання листа:', err);
    return error('Не вдалося надіслати. Спробуйте ще раз пізніше.', 500);
  }
}
