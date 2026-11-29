import { createServer } from 'node:http';
import { isIP } from 'node:net';
import nodemailer from 'nodemailer';

const port = Number(process.env.PORT || 10000);
const smtpUser = process.env.SMTP_USER;
const smtpPassword = process.env.SMTP_APP_PASSWORD;
const recipient = process.env.CONTACT_TO || 'orvilo.officialteam@gmail.com';
const allowedOrigins = new Set(
  (process.env.ALLOWED_ORIGINS || '').split(',').map((value) => value.trim()).filter(Boolean)
);
const windowMs = 10 * 60 * 1000;
const maxRequests = 5;
const requestCounts = new Map();
const maxBodyBytes = 12 * 1024;

const transporter = smtpUser && smtpPassword
  ? nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: smtpUser, pass: smtpPassword },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    })
  : null;

function sendJson(res, status, payload, origin) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...(origin ? {
      'Access-Control-Allow-Origin': origin,
      'Vary': 'Origin',
    } : {}),
  });
  res.end(JSON.stringify(payload));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBodyBytes) {
        reject(Object.assign(new Error('Request too large'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(Object.assign(new Error('Invalid JSON'), { statusCode: 400 }));
      }
    });
    req.on('error', reject);
  });
}

function clean(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function rateLimited(key) {
  const now = Date.now();
  const current = requestCounts.get(key);
  if (!current || now - current.startedAt >= windowMs) {
    requestCounts.set(key, { startedAt: now, count: 1 });
    return false;
  }
  current.count += 1;
  return current.count > maxRequests;
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || '/', 'http://localhost');
  if (req.method === 'GET' && url.pathname === '/health') {
    return sendJson(res, 200, { ok: true, service: 'orvilo-contact-api' });
  }
  if (url.pathname !== '/api/contact') {
    return sendJson(res, 404, { error: 'Not found' });
  }

  const origin = req.headers.origin || '';
  if (origin && !allowedOrigins.has(origin)) {
    return sendJson(res, 403, { error: 'Origin not allowed' });
  }
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '600',
      ...(origin ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' } : {}),
    });
    return res.end();
  }
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed' }, origin);
  }
  if (!transporter) {
    return sendJson(res, 503, { error: 'Contact email service is not configured yet.' }, origin);
  }

  const forwarded = (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim();
  const ip = isIP(forwarded) ? forwarded : (req.socket.remoteAddress || 'unknown');
  if (rateLimited(ip)) {
    return sendJson(res, 429, { error: 'Too many messages. Please try again later.' }, origin);
  }

  try {
    const body = await readJson(req);
    if (clean(body.website, 200)) {
      return sendJson(res, 200, { ok: true }, origin);
    }
    const name = clean(body.name, 100);
    const email = clean(body.email, 254);
    const subject = clean(body.subject, 120);
    const message = clean(body.message, 5000);
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        subject.length < 2 || message.length < 10) {
      return sendJson(res, 400, { error: 'Please check the form fields and try again.' }, origin);
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message);
    await transporter.sendMail({
      from: { name: 'ORVILO Website', address: smtpUser },
      to: recipient,
      replyTo: email,
      subject: `[ORVILO Website] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      html: `<h2>New ORVILO website enquiry</h2><p><b>Name:</b> ${safeName}</p><p><b>Email:</b> ${safeEmail}</p><p><b>Subject:</b> ${safeSubject}</p><hr><p style="white-space:pre-wrap">${safeMessage}</p>`,
    });
    return sendJson(res, 200, { ok: true, message: 'Message sent.' }, origin);
  } catch (error) {
    const status = error?.statusCode || 500;
    return sendJson(res, status, {
      error: status === 500 ? 'Unable to send your message right now. Please email ORVILO directly.' : error.message,
    }, origin);
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`ORVILO contact API listening on port ${port}`);
});
