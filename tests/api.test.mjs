import assert from 'assert/strict'
import { spawn, spawnSync } from 'child_process'
import fs from 'fs'
import http from 'http'
import { createRequire } from 'module'
import net from 'net'
import test from 'node:test'
import os from 'os'
import path from 'path'
import { fileURLToPath } from 'url'
import { MongoMemoryServer } from 'mongodb-memory-server-core'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)
const jwt = require('jsonwebtoken'),
  bcrypt = require('bcryptjs'),
  { MongoClient, ObjectId } = require('mongodb')
const dist = (f) => path.join(root, 'dist', f)

test('API', { timeout: 900000 }, async () => {
  const freePort = () =>
    new Promise((r) => {
      const x = net.createServer().listen(0, '127.0.0.1', () => {
        const { port } = x.address()
        x.close(() => r(port))
      })
    })
  const [PM, PA, PC, PG, PS] = await Promise.all([
    freePort(),
    freePort(),
    freePort(),
    freePort(),
    freePort()
  ])
  // run from temp folders: .env and log files must not touch the project
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'axuraa-test-')),
    emptyDir = fs.mkdtempSync(path.join(os.tmpdir(), 'axuraa-empty-'))
  let pass = 0,
    fail = 0
  const ok = (n, c, x) => {
    c
      ? pass++
      : (fail++,
        console.log(
          'FAIL',
          n,
          typeof x === 'string' ? x : JSON.stringify(x)?.slice(0, 400)
        ))
  }
  // mocks
  const up = [],
    destroyed = []
  let upN = 0,
    groq = [],
    groqFail = false
  const cl = http
    .createServer((q, r) => {
      let b = ''
      q.setEncoding('latin1')
      q.on('data', (d) => (b += d))
      q.on('end', () => {
        const g = (n) =>
          (b.match(new RegExp('name="' + n + '"\\r\\n\\r\\n([^\\r]*)')) ||
            [])[1]
        r.setHeader('content-type', 'application/json')
        if (q.url.includes('destroy')) {
          destroyed.push(
            decodeURIComponent(
              (b.match(/public_id=([^&]*)/) || [])[1] || g('public_id') || b
            )
          )
          return r.end('{"result":"ok"}')
        }
        const id = g('folder') + '/' + g('public_id')
        up.push({ id, t: g('transformation') })
        r.end(
          JSON.stringify({
            public_id: id,
            secure_url: `https://res.cloudinary.com/x/image/upload/v17${++upN}/${id}.png`,
            bytes: 1
          })
        )
      })
    })
    .listen(PC)
  let groqGone = [],
    groqBusy = [],
    groqReply = 'ANSWER'
  const gr = http
    .createServer((q, r) => {
      let b = ''
      q.on('data', (d) => (b += d))
      q.on('end', () => {
        r.setHeader('content-type', 'application/json')
        if (q.url.endsWith('/models')) {
          return r.end(
            JSON.stringify({
              data: [
                { id: 'whisper-x' },
                { id: 'new/chat-model', active: true }
              ]
            })
          )
        }
        const j = JSON.parse(b)
        groq.push(j)
        if (groqFail || groqBusy.includes(j.model)) {
          r.statusCode = 429
          return r.end('{}')
        }
        if (groqGone.includes(j.model)) {
          r.statusCode = 404
          return r.end(JSON.stringify({ error: { code: 'model_not_found' } }))
        }
        r.end(
          JSON.stringify({ choices: [{ message: { content: groqReply } }] })
        )
      })
    })
    .listen(PG)
  fs.writeFileSync(
    path.join(cwd, '.env'),
    `JWT_SECRET=real-strong-secret-from-dotenv-0123456789
CLOUDINARY_CLOUD_NAME=x
CLOUDINARY_API_KEY=k
CLOUDINARY_API_SECRET=s
DATABASE_Atlas=mongodb://127.0.0.1:${PM}/axtest
PORT=${PA}
`
  )
  const m = await MongoMemoryServer.create({
    instance: { port: PM, dbName: 'axtest' }
  })
  const mc = new MongoClient(`mongodb://127.0.0.1:${PM}`)
  await mc.connect()
  const db = mc.db('axtest')
  // pre-existing production-like state: one client with explicit null email, sparse index
  await db
    .collection('clients')
    .createIndex({ email: 1 }, { unique: true, sparse: true, background: true })
  await db
    .collection('clients')
    .insertOne({ name: 'old', email: null, social_media: [] })
  const env = {
    ...process.env,
    CLOUDINARY_URL: `cloudinary://k:s@x?upload_prefix=http://127.0.0.1:${PC}`,
    GROQ_BASE_URL: `http://127.0.0.1:${PG}`,
    SMTP_HOST: '127.0.0.1',
    SMTP_PORT: String(PS),
    MAIL_FROM: 'a@axuraa.test',
    CONTACT_NOTIFY_TO: 'team@axuraa.test',
    GROQ_API_KEY: 'k'
  }
  for (const k of ['NODE_ENV', 'JWT_SECRET', 'DATABASE_Atlas', 'PORT'])
    delete env[k]
  const clean = { ...process.env }
  for (const k of ['JWT_SECRET', 'DATABASE_Atlas']) delete clean[k]
  // startup guards (cwd without .env)
  let s = spawnSync('node', [dist('server.js')], {
    cwd: emptyDir,
    env: clean,
    encoding: 'utf8',
    timeout: 20000
  })
  ok(
    'no secret -> refuses start',
    s.status !== 0 && /JWT_SECRET/.test(s.stderr),
    s.stderr
  )
  s = spawnSync('node', [dist('server.js')], {
    cwd: emptyDir,
    encoding: 'utf8',
    timeout: 20000,
    env: {
      ...clean,
      JWT_SECRET: 'your-default-secret-key',
      DATABASE_Atlas: 'x'
    }
  })
  ok(
    'default secret refused',
    s.status !== 0 && /publicly known/.test(s.stderr),
    s.stderr
  )
  s = spawnSync('node', [dist('scripts/createAdmin.js')], {
    cwd,
    encoding: 'utf8',
    timeout: 30000,
    env: {
      ...env,
      ADMIN_NAME: 'Root',
      ADMIN_EMAIL: 'Root@x.com',
      ADMIN_PASSWORD: 'Passw0rd!'
    }
  })
  ok('seed admin', s.status === 0, s.stderr + s.stdout)
  s = spawnSync('node', [dist('scripts/createAdmin.js')], {
    cwd,
    encoding: 'utf8',
    timeout: 30000,
    env: {
      ...env,
      ADMIN_NAME: 'Root',
      ADMIN_EMAIL: 'root@x.com',
      ADMIN_PASSWORD: 'Passw0rd!'
    }
  })
  ok('seed dup refused', s.status === 1, s.stdout)
  const p = spawn('node', [dist('server.js')], { cwd, env })
  let out = ''
  p.stdout.on('data', (d) => (out += d))
  p.stderr.on('data', (d) => (out += d))
  const B = `http://127.0.0.1:${PA}`,
    A = '/api/v1'
  for (let i = 0; i < 40; i++) {
    try {
      await fetch(B + '/health')
      break
    } catch {
      /* not up yet */ await new Promise((r) => setTimeout(r, 500))
    }
  }
  const q = async (meth, u, body, h = {}) => {
    const raw = typeof body === 'string' || body instanceof FormData
    const r = await fetch(B + u, {
      method: meth,
      headers: {
        ...(body && !raw ? { 'content-type': 'application/json' } : {}),
        ...h
      },
      body: body ? (raw ? body : JSON.stringify(body)) : undefined
    })
    const t = await r.text()
    let j
    try {
      j = JSON.parse(t)
    } catch {
      // not a JSON response
    }
    return { s: r.status, j, t, h: r.headers }
  }
  let r
  ok('health', (await q('GET', '/health')).s === 200)
  r = await q('GET', '/nope/a:b.c')
  ok(
    '404 json',
    r.s === 404 &&
      r.j?.status === 'error' &&
      r.j.message.includes('/nope/a:b.c'),
    r.t
  )
  // mail sink
  const mails = []
  const smtp = net
    .createServer((c) => {
      let data = false,
        b = ''
      c.write('220 x\r\n')
      c.on('error', () => {})
      c.on('data', (d) => {
        b += d
        for (;;) {
          if (data) {
            const e = b.indexOf('\r\n.\r\n')
            if (e < 0) return
            mails.push(b.slice(0, e))
            b = b.slice(e + 5)
            data = false
            c.write('250 ok\r\n')
            continue
          }
          const e = b.indexOf('\r\n')
          if (e < 0) return
          const l = b.slice(0, e)
          b = b.slice(e + 2)
          if (/^DATA/i.test(l)) {
            data = true
            c.write('354 go\r\n')
          } else if (/^QUIT/i.test(l)) {
            c.end('221 bye\r\n')
          } else c.write('250 ok\r\n')
        }
      })
    })
    .listen(PS)
  // auth
  const adm = {
    name: 'x',
    email: 'e@x.com',
    password: 'Passw0rd<1',
    role: 'SUPER_ADMIN'
  }
  ok('C1', (await q('POST', A + '/admins', adm)).s === 401)
  const L = await q('POST', A + '/admins/login', {
    email: 'ROOT@x.com',
    password: 'Passw0rd!'
  })
  ok('login', L.s === 200, L.t)
  const H = { authorization: 'Bearer ' + L.j.data.token },
    rootId = L.j.data.admin.id
  ok(
    'C2 forged',
    (
      await q('GET', A + '/admins', null, {
        authorization:
          'Bearer ' +
          jwt.sign(
            { adminId: rootId, email: 'h', role: 'SUPER_ADMIN' },
            'your-default-secret-key'
          )
      })
    ).s === 401
  )
  ok('admin ok', (await q('GET', A + '/admins', null, H)).s === 200)
  const oid = '64a1b2c3d4e5f67890123456'
  for (const [me, u] of [
    ['GET', '/contact-requests'],
    ['GET', '/contact-requests/' + oid],
    ['POST', '/roles'],
    ['PUT', '/roles/' + oid],
    ['DELETE', '/roles/' + oid],
    ['POST', '/compress-sp'],
    ['PUT', '/compress-sp/' + oid],
    ['DELETE', '/compress-sp/' + oid],
    ['PATCH', '/services/' + oid + '/icon'],
    ['PATCH', '/team-members/' + oid + '/image']
  ])
    ok(
      '401 ' + me + u,
      (await q(me, A + u, me === 'GET' || me === 'DELETE' ? null : {})).s ===
        401
    )
  for (const u of [
    '/roles',
    '/compress-sp',
    '/clients',
    '/projects',
    '/services',
    '/team-members',
    '/testimonials',
    '/features',
    '/technologies',
    '/site/contact',
    '/site/home/partners'
  ])
    ok('public ' + u, (await q('GET', A + u)).s === 200)
  ok(
    'optional auth bad token ok',
    (await q('GET', A + '/clients', null, { authorization: 'Bearer zz' })).s ===
      200
  )
  // dashboard content: bilingual texts, packages, request status, site content
  {
    const L = (en, ar) => ({ en, ar })
    const raw = async (u) =>
      (await q('GET', A + u + '?raw=true', null, H)).j.data
    let t1 = await q(
      'POST',
      A + '/technologies',
      { name: 'Bi', type: 'AI', description: L('d', 'و') },
      H
    )
    const tid = t1.j.data._id
    ok('tech raw', (await raw('/technologies/' + tid)).description.ar === 'و')
    ok(
      'tech localized',
      (await q('GET', A + '/technologies/' + tid + '?lang=ar')).j.data
        .description === 'و'
    )
    const svc = await q(
      'POST',
      A + '/services',
      {
        icon: 'i',
        title: L('S', 'خ'),
        description: L('d', 'و'),
        what_we_do: { description: L('w', 'ع') },
        type: 'service',
        technologies_used: [tid],
        description_stories: L('st', 'ق'),
        packages: [
          { title: L('P', 'ب'), features: [L('f', 'م')], is_popular: true }
        ]
      },
      H
    )
    ok('service with packages', svc.s === 201, svc.t)
    const sid = svc.j.data._id
    const s1 = (await q('GET', A + '/services/' + sid + '?lang=ar')).j.data
    ok('service tech id', s1.technologies_used[0]._id === tid, s1)
    ok(
      'packages localized',
      s1.packages[0].title === 'ب' && s1.packages[0].features[0] === 'م',
      s1.packages
    )
    ok('stories intro kept', s1.description_stories === 'ق')
    ok(
      'clear intro',
      (await q('PUT', A + '/services/' + sid, { description_stories: null }, H))
        .s === 200 && !(await raw('/services/' + sid)).description_stories
    )
    const cl1 = await q('POST', A + '/clients', { name: L('Cn', 'عم') }, H)
    const cid = cl1.j.data._id
    ok(
      'client default en',
      (await q('GET', A + '/clients/' + cid)).j.data.name === 'Cn'
    )
    await q('PUT', A + '/clients/' + cid, { name: { en: 'Cx' } }, H)
    ok(
      'client merge keeps ar',
      (await q('GET', A + '/clients/' + cid + '?lang=ar')).j.data.name === 'عم'
    )
    ok(
      'client no name 400',
      (await q('POST', A + '/clients', { name: { ar: 'x' } }, H)).s === 400
    )
    const ro = await q(
      'POST',
      A + '/roles',
      { title: L('R', 'د'), level: 1 },
      H
    )
    const tm = await q(
      'POST',
      A + '/team-members',
      {
        name: L('M', 'ع'),
        email: 'bi@x.com',
        role_id: ro.j.data._id,
        is_displayed_in_website: true
      },
      H
    )
    const m1 = (
      await q('GET', A + '/team-members/' + tm.j.data._id + '?lang=ar')
    ).j.data
    ok('member localized', m1.name === 'ع' && m1.role_id.title === 'د', m1)
    for (const u of [
      '/team-members/' + tm.j.data._id,
      '/roles/' + ro.j.data._id,
      '/clients/' + cid,
      '/services/' + sid,
      '/technologies/' + tid
    ])
      ok('cleanup ' + u, (await q('DELETE', A + u, null, H)).s === 200)

    const cr = await q('POST', A + '/contact-requests', {
      full_name: 'n',
      email: 'a@a.com',
      message: 'm',
      services_interest: ['ERP']
    })
    ok('request starts new', cr.j.data.status === 'new')
    ok(
      'public cannot set status',
      (
        await q('POST', A + '/contact-requests', {
          full_name: 'n',
          email: 'a@a.com',
          message: 'm',
          services_interest: ['ERP'],
          status: 'replied'
        })
      ).s === 400
    )
    const cu = A + '/contact-requests/' + cr.j.data._id
    ok(
      'request replied',
      (await q('PUT', cu, { status: 'replied' }, H)).j.data.status === 'replied'
    )
    ok('bad status', (await q('PUT', cu, { status: 'x' }, H)).s === 400)
    await q('DELETE', cu, null, H)

    const hist = {
      title: L('T', 'ت'),
      timeline: [{ year: '2020', title: L('a', 'أ'), description: L('b', 'ب') }]
    }
    ok(
      'site needs auth',
      (await q('PUT', A + '/site/about/history', hist)).s === 401
    )
    ok(
      'site saved',
      (await q('PUT', A + '/site/about/history', hist, H)).s === 200
    )
    ok(
      'site localized',
      (await q('GET', A + '/site/about/history?lang=ar')).j.timeline[0]
        .title === 'أ'
    )
    ok(
      'site validated',
      (await q('PUT', A + '/site/contact', { title: 'x' }, H)).s === 400
    )
    const key = 'home.hero.title1'
    const put = (value) =>
      q('PUT', A + '/site/content', { entries: [{ key, value }] }, H)
    ok('content saved', (await put({ en: 'Hi', ar: '' })).s === 200)
    ok('content en', (await q('GET', A + '/site/content')).j.data[key] === 'Hi')
    ok(
      'empty ar left out',
      !(key in (await q('GET', A + '/site/content?lang=ar')).j.data)
    )
    ok(
      'content reset',
      (await put(null)).s === 200 && !(key in (await raw('/site/content')))
    )
    ok(
      'content bad key',
      (
        await q(
          'PUT',
          A + '/site/content',
          { entries: [{ key: '$x', value: null }] },
          H
        )
      ).s === 400
    )
  }
  r = await q('POST', A + '/admins', { ...adm, role: 'EDITOR' }, H)
  ok('create editor', r.s === 201, r.t)
  const edId = r.j.data.id
  ok(
    'dup admin 409',
    (r = await q('POST', A + '/admins', adm, H)).s === 409 &&
      /email/.test(r.j.message) &&
      !/React|Axuraa/.test(r.t),
    r.t
  )
  const E = await q('POST', A + '/admins/login', {
    email: 'e@x.com',
    password: 'Passw0rd<1'
  })
  const EH = { authorization: 'Bearer ' + E.j.data.token }
  ok('editor 403', (await q('GET', A + '/admins', null, EH)).s === 403)
  await q('PUT', A + '/admins/' + edId, { role: 'SUPER_ADMIN' }, H)
  ok('role change is live', (await q('GET', A + '/admins', null, EH)).s === 200)
  ok(
    'demote ok',
    (await q('PUT', A + '/admins/' + edId, { role: 'EDITOR' }, H)).s === 200
  )
  ok(
    'last super delete',
    (await q('DELETE', A + '/admins/' + rootId, null, H)).s === 409
  )
  ok(
    'last super demote',
    (await q('PUT', A + '/admins/' + rootId, { role: 'EDITOR' }, H)).s === 409
  )
  ok(
    'self same role ok',
    (
      await q(
        'PUT',
        A + '/admins/' + rootId,
        { role: 'SUPER_ADMIN', name: 'N' },
        H
      )
    ).s === 200
  )
  ok('empty update', (await q('PUT', A + '/admins/' + rootId, {}, H)).s === 400)
  await q('DELETE', A + '/admins/' + edId, null, H)
  ok(
    'H8 deleted token',
    (await q('GET', A + '/admins/profile', null, EH)).s === 401
  )
  ok(
    'no password leak',
    !/password|\$2[ab]/.test((await q('GET', A + '/admins', null, H)).t)
  )
  // data
  const role = (await q('POST', A + '/roles', { title: 'Dev', level: 3 }, H)).j
    .data._id
  ok(
    'dup role 409',
    (await q('POST', A + '/roles', { title: 'Dev', level: 3 }, H)).s === 409
  )
  const c1 = (
    await q(
      'POST',
      A + '/clients',
      { name: 'A', email: 'c@c.com', phone_number: '+201234567890' },
      H
    )
  ).j.data._id
  for (const n of ['B', 'C'])
    ok(
      'client no email ' + n,
      (r = await q('POST', A + '/clients', { name: n }, H)).s === 201,
      r.t
    )
  ok(
    'client dup email',
    (await q('POST', A + '/clients', { name: 'D', email: 'c@c.com' }, H)).s ===
      409
  )
  for (const n of [1, 2])
    ok(
      'team no email',
      (r = await q(
        'POST',
        A + '/team-members',
        { name: 't' + n, phone_number: '+20123456789' + n, role_id: role },
        H
      )).s === 201,
      r.t
    )
  const tm = r.j.data._id
  ok(
    'team bad role',
    (await q('PUT', A + '/team-members/' + tm, { role_id: oid }, H)).s === 404
  )
  ok(
    'team bad tech',
    (await q('PUT', A + '/team-members/' + tm, { technologies_used: [oid] }, H))
      .s === 404
  )
  for (const u of ['/clients', '/clients/' + c1, '/team-members']) {
    ok(
      'pii hidden ' + u,
      !/phone_number|"email"/.test((await q('GET', A + u)).t)
    )
    ok(
      'pii admin ' + u,
      /phone_number/.test((await q('GET', A + u, null, H)).t)
    )
  }
  ok('bad id', (await q('GET', A + '/projects/abc')).s === 400)
  ok(
    'bad id put',
    (await q('PUT', A + '/projects/abc', { title: { en: 'a' } }, H)).s === 400
  )
  const pb = {
    title: { en: 'P', ar: 'م' },
    subTitle: { en: 'S', ar: 'س' },
    project_manager: 'me',
    start_work: '2025-01-01',
    client_id: c1,
    team_members: [tm],
    case_study_results: [{ value: '1', description: { en: 'd' } }]
  }
  ok(
    'bogus member',
    (await q('POST', A + '/projects', { ...pb, team_members: [oid] }, H)).s ===
      404
  )
  ok(
    'bad dates',
    (await q('POST', A + '/projects', { ...pb, end_work: '2024-01-01' }, H))
      .s === 400
  )
  ok(
    'subTitle 400',
    (await q('POST', A + '/projects', { ...pb, subTitle: undefined }, H)).s ===
      400
  )
  r = await q(
    'POST',
    A + '/projects',
    { ...pb, end_work: '2025-06-01', url_deployment: 'https://a.com' },
    H
  )
  ok(
    'M3',
    r.s === 201 && r.j.data._id && !r.t.includes('$__') && r.j.data.end_work,
    r.t
  )
  const pid = r.j.data._id
  ok(
    'update dates',
    (await q('PUT', A + '/projects/' + pid, { end_work: '2024-01-01' }, H))
      .s === 400
  )
  ok(
    'update clear date',
    (r = await q('PUT', A + '/projects/' + pid, { end_work: null }, H)).s ===
      200 && r.j.data.end_work === null,
    r.t
  )
  ok(
    'update bad client',
    (await q('PUT', A + '/projects/' + pid, { client_id: oid }, H)).s === 404
  )
  ok(
    'missing proj 404',
    (await q('PUT', A + '/projects/' + oid, { title: { en: 'z' } }, H)).s ===
      404
  )
  r = await q('PUT', A + '/projects/' + pid, { title: { en: 'New' } }, H)
  ok(
    'H7 keeps ar',
    r.j.data.title.ar === 'م' && r.j.data.title.en === 'New',
    r.t
  )
  ok(
    'clear ar',
    (r = await q(
      'PUT',
      A + '/projects/' + pid,
      { subTitle: { en: 'S2', ar: '' } },
      H
    )).s === 200 &&
      (await q('GET', A + '/projects/' + pid + '?lang=ar')).j.data.subTitle ===
        'S2',
    r.t
  )
  ok(
    'raw',
    (await q('GET', A + '/projects/' + pid + '?raw=true')).j.data.title.ar ===
      'م'
  )
  ok(
    'ar',
    (await q('GET', A + '/projects/' + pid + '?lang=ar')).j.data.title === 'م'
  )
  ok(
    'ar-EG',
    (
      await q('GET', A + '/projects/' + pid, null, {
        'accept-language': 'ar-EG,ar;q=0.9,en;q=0.5'
      })
    ).j.data.title === 'م'
  )
  ok(
    'fr->en',
    (await q('GET', A + '/projects/' + pid, null, { 'accept-language': 'fr' }))
      .j.data.title === 'New'
  )
  ok(
    'query beats header',
    (
      await q('GET', A + '/projects/' + pid + '?lang=en', null, {
        'accept-language': 'ar'
      })
    ).j.data.title === 'New'
  )
  ok(
    'proj pii',
    !/phone_number|"email"/.test((await q('GET', A + '/projects')).t)
  )
  ok(
    'client embedded',
    (await q('GET', A + '/projects/' + pid)).j.data.client_id.name === 'A'
  )
  const sb = {
    icon: 'https://example.com/i.png',
    title: { en: 'S', ar: 'خ' },
    description: { en: 'd' },
    what_we_do: { description: { en: 'w', ar: 'و' }, units: [{ en: 'u' }] },
    type: 'service'
  }
  const sid = (await q('POST', A + '/services', sb, H)).j.data._id
  r = await q(
    'PUT',
    A + '/services/' + sid,
    { what_we_do: { description: { en: 'w2' } } },
    H
  )
  ok(
    'nested merge',
    r.j.data.what_we_do.description.ar === 'و' &&
      r.j.data.what_we_do.description.en === 'w2' &&
      r.j.data.what_we_do.units.length === 1,
    r.t
  )
  await db
    .collection('services')
    .updateOne({ _id: new ObjectId(sid) }, { $set: { subtitle: null } })
  ok(
    'merge over stored null',
    (r = await q(
      'PUT',
      A + '/services/' + sid,
      { subtitle: { en: 'x', ar: 'ي' } },
      H
    )).s === 200 && r.j.data.subtitle.ar === 'ي',
    r.t
  )
  ok(
    'service bad tech',
    (await q('PUT', A + '/services/' + sid, { technologies_used: [oid] }, H))
      .s === 404
  )
  ok(
    'link',
    (r = await q(
      'POST',
      A + '/compress-sp',
      { services_id: sid, projects_id: pid },
      H
    )).s === 201
  )
  const lid = r.j.data._id
  ok(
    'dup link',
    (
      await q(
        'POST',
        A + '/compress-sp',
        { services_id: sid, projects_id: pid },
        H
      )
    ).s === 409
  )
  ok(
    'link bad ref',
    (await q('PUT', A + '/compress-sp/' + lid, { projects_id: oid }, H)).s ===
      404
  )
  const f1 = (
    await q(
      'POST',
      A + '/features',
      {
        title: { en: 'F', ar: 'ف' },
        description: { en: 'd' },
        SP_id: sid,
        SP_type: 'Service'
      },
      H
    )
  ).j.data._id
  await q(
    'POST',
    A + '/features',
    {
      title: { en: 'F2' },
      description: { en: 'd' },
      SP_id: pid,
      SP_type: 'Project'
    },
    H
  )
  ok(
    'feature wrong parent',
    (await q('PUT', A + '/features/' + f1, { SP_type: 'Project' }, H)).s === 404
  )
  ok(
    'feature upd',
    (r = await q('PUT', A + '/features/' + f1, { title: { en: 'G' } }, H)).j
      .data.title.ar === 'ف',
    r.t
  )
  const te = (
    await q(
      'POST',
      A + '/testimonials',
      { client_id: c1, project_id: pid, message: { en: 'hi', ar: 'اهلا' } },
      H
    )
  ).j.data._id
  r = await q('GET', A + '/testimonials?lang=ar')
  ok(
    'H1',
    r.s === 200 &&
      r.j.data[0].message === 'اهلا' &&
      r.j.data[0].client_id.name === 'A' &&
      !/"email"/.test(r.t),
    r.t
  )
  ok(
    'H1 id',
    (await q('GET', A + '/testimonials/' + te)).j.data.message === 'hi'
  )
  ok(
    'test raw',
    (await q('GET', A + '/testimonials?raw=true')).j.data[0].message.ar ===
      'اهلا'
  )
  ok(
    'test bad ref',
    (await q('PUT', A + '/testimonials/' + te, { project_id: oid }, H)).s ===
      404
  )
  for (const [name, type] of [
    ['Figma', 'UI/UX'],
    ['TypeScript', 'Language']
  ])
    ok(
      'tech type ' + type,
      (await q('POST', A + '/technologies', { name, type }, H)).j?.data
        ?.type === type
    )
  ok(
    'tech type unknown',
    (await q('POST', A + '/technologies', { name: 'X', type: 'Other' }, H))
      .s === 400
  )
  ok(
    'tech type 400',
    (await q('POST', A + '/technologies', { name: 'R' }, H)).s === 400
  )
  // permissions, guards, visibility, pagination
  const AD = {
    name: 'ed',
    email: 'ed@x.com',
    password: 'Passw0rd!2',
    role: 'EDITOR'
  }
  await q('POST', A + '/admins', AD, H)
  const edl = await q('POST', A + '/admins/login', {
    email: AD.email,
    password: AD.password
  })
  const ED = { authorization: 'Bearer ' + edl.j.data.token }
  for (const u of [
    'clients',
    'projects',
    'services',
    'features',
    'testimonials',
    'team-members',
    'technologies',
    'roles',
    'compress-sp',
    'contact-requests'
  ])
    ok(
      'editor cannot delete ' + u,
      (await q('DELETE', A + '/' + u + '/' + oid, null, ED)).s === 403
    )
  ok(
    'editor can edit',
    (await q('PUT', A + '/clients/' + c1, { country: 'EG' }, ED)).s === 200
  )
  ok(
    'clear field',
    (r = await q('PUT', A + '/clients/' + c1, { country: null }, ED)).s ===
      200 && r.j.data.country === null,
    r.t
  )
  for (const x of [1, 2]) {
    const z = (
      await q(
        'POST',
        A + '/clients',
        { name: 'z' + x, email: 'z' + x + '@x.com' },
        H
      )
    ).j.data._id
    ok(
      'clear email ' + x,
      (r = await q('PUT', A + '/clients/' + z, { email: null }, H)).s === 200 &&
        !r.j.data.email,
      r.t
    )
  }
  ok(
    'js uri',
    (
      await q(
        'PUT',
        A + '/clients/' + c1,
        { image_url: 'javascript://x/%0aalert(1)' },
        H
      )
    ).s === 400
  )
  for (const u of ['clients/' + c1, 'roles/' + role, 'team-members/' + tm])
    ok(
      'in use ' + u,
      (r = await q('DELETE', A + '/' + u, null, H)).s === 409,
      r.t
    )
  const tech = (
    await q('POST', A + '/technologies', { name: 'React', type: 'Frontend' }, H)
  ).j.data._id
  await q('PUT', A + '/services/' + sid, { technologies_used: [tech] }, H)
  ok(
    'tech in use',
    (await q('DELETE', A + '/technologies/' + tech, null, H)).s === 409
  )
  await q('PUT', A + '/services/' + sid, { technologies_used: [] }, H)
  ok(
    'tech free',
    (await q('DELETE', A + '/technologies/' + tech, null, H)).s === 200
  )
  ok(
    'hidden member',
    (await q('GET', A + '/team-members/' + tm)).s === 404 &&
      (await q('GET', A + '/team-members')).j.data.length === 0 &&
      (await q('GET', A + '/team-members/' + tm, null, H)).s === 200
  )
  await q(
    'PUT',
    A + '/team-members/' + tm,
    { is_displayed_in_website: true },
    H
  )
  r = await q('GET', A + '/team-members')
  ok('shown member', r.j.data.length === 1 && !/phone_number/.test(r.t), r.t)
  await q('PUT', A + '/services/' + sid, { is_active: false }, H)
  ok(
    'inactive service',
    (await q('GET', A + '/services/' + sid)).s === 404 &&
      (await q('GET', A + '/services')).j.data.length === 0 &&
      (await q('GET', A + '/services', null, H)).j.data.length === 1
  )
  await q('PUT', A + '/services/' + sid, { is_active: true }, H)
  ok('active service', (await q('GET', A + '/services/' + sid)).s === 200)
  r = await q('GET', A + '/clients?page=2&limit=2')
  ok(
    'page',
    r.j.data.length === 2 &&
      r.j.pagination.page === 2 &&
      r.j.pagination.total >= 4,
    r.t
  )
  const p1 = (await q('GET', A + '/clients?limit=2')).j.data.map((x) => x._id)
  ok('pages differ', !r.j.data.some((x) => p1.includes(x._id)))
  ok('no page = all', !(await q('GET', A + '/clients')).j.pagination)
  for (const b of ['0', '-1', 'x', '1.5', '1e99'])
    ok('bad page ' + b, (await q('GET', A + '/clients?page=' + b)).s === 400)
  for (const u of [
    'roles',
    'services',
    'projects',
    'features',
    'testimonials',
    'team-members',
    'technologies',
    'compress-sp'
  ])
    ok(
      'paged ' + u,
      (r = await q('GET', A + '/' + u + '?limit=1')).s === 200 &&
        r.j.pagination.limit === 1 &&
        r.j.data.length <= 1,
      r.t
    )
  for (const u of ['admins', 'contact-requests'])
    ok(
      'paged ' + u,
      (await q('GET', A + '/' + u + '?limit=1', null, H)).j.pagination
        ?.limit === 1
    )
  // password change revokes tokens; escaped legacy passwords
  await new Promise((x) => setTimeout(x, 1100))
  await q(
    'PUT',
    A + '/admins/' + edl.j.data.admin.id,
    { password: 'NewPass<1' },
    H
  )
  ok(
    'token revoked',
    (await q('GET', A + '/admins/profile', null, ED)).s === 401
  )
  ok(
    'new login',
    (r = await q('POST', A + '/admins/login', {
      email: AD.email,
      password: 'NewPass<1'
    })).s === 200 &&
      (
        await q('GET', A + '/admins/profile', null, {
          authorization: 'Bearer ' + r.j.data.token
        })
      ).s === 200 &&
      !/passwordChangedAt/.test(r.t)
  )
  await db
    .collection('admins')
    .updateOne(
      { email: AD.email },
      { $set: { password: bcrypt.hashSync('Old&lt;pass1', 4) } }
    )
  ok(
    'legacy login',
    (
      await q('POST', A + '/admins/login', {
        email: AD.email,
        password: 'Old<pass1'
      })
    ).s === 200
  )
  ok(
    'legacy rehashed',
    bcrypt.compareSync(
      'Old<pass1',
      (await db.collection('admins').findOne({ email: AD.email })).password
    )
  )
  ok(
    'bad login 401',
    (
      await q('POST', A + '/admins/login', {
        email: AD.email,
        password: 'nope'
      })
    ).s === 401
  )
  // contact
  const cb = {
    full_name: 'n',
    email: 'a@a.com',
    message: 'm',
    services_interest: ['ERP']
  }
  r = await q('POST', A + '/contact-requests', { ...cb, full_name: undefined })
  ok(
    'contact 400',
    r.s === 400 && r.j.message && Array.isArray(r.j.errors),
    r.t
  )
  r = await q('POST', A + '/contact-requests', cb)
  ok('contact ok', r.s === 201)
  const cid = r.j.data._id
  for (let i = 0; i < 30 && !mails.length; i++)
    await new Promise((x) => setTimeout(x, 100))
  ok(
    'mail sent',
    mails.length === 1 &&
      /New contact request/.test(mails[0]) &&
      /Reply-To: a@a.com/i.test(mails[0]),
    mails
  )
  ok(
    'contact put',
    (await q('PUT', A + '/contact-requests/' + cid, { message: 'x' }, H)).s ===
      200
  )
  ok(
    'contact admin read',
    (await q('GET', A + '/contact-requests', null, H)).s === 200
  )
  r = await q(
    'POST',
    A + '/contact-requests',
    'full_name=%3Cscript%3E&email=a@a.com&message=m&services_interest[]=ERP',
    { 'content-type': 'application/x-www-form-urlencoded' }
  )
  ok(
    'text stored as entered',
    r.s === 201 && r.j.data.full_name === '<script>',
    r.t
  )
  ok(
    'nosql obj',
    (
      await q('POST', A + '/admins/login', {
        email: { $gt: '' },
        password: 'x'
      })
    ).s === 400
  )
  ok(
    '30kb ok',
    (r = await q(
      'PUT',
      A + '/projects/' + pid,
      { overview: { en: 'x'.repeat(30000) } },
      H
    )).s === 200,
    r.t
  )
  ok(
    '413',
    (
      await q(
        'PUT',
        A + '/projects/' + pid,
        { overview: { en: 'x'.repeat(120000) } },
        H
      )
    ).s === 413
  )
  r = await q('POST', A + '/bot', '{bad', {
    'content-type': 'application/json'
  })
  ok(
    'bad json 400+cors',
    r.s === 400 && r.h.get('access-control-allow-origin') === '*',
    r.t
  )
  // uploads
  const img = (
    n = 'my photo?&#.v2.png',
    field = 'image',
    type = 'image/png',
    size = 100
  ) => {
    const fd = new FormData()
    fd.append(field, new Blob([new Uint8Array(size)], { type }), n)
    return fd
  }
  r = await q('PATCH', A + '/projects/' + pid + '/main-image', img(), H)
  ok(
    'upload',
    r.s === 200 &&
      r.j.data.main_image_url.includes('Axuraa/projects/my-photo-v2-'),
    r.t
  )
  ok('1920', /1920/.test(up.at(-1)?.t), up.at(-1))
  const first = up.at(-1)?.id
  r = await q('PATCH', A + '/projects/' + pid + '/main-image', img(), H)
  ok('old image deleted', destroyed.length === 1 && destroyed[0] === first, {
    destroyed,
    first
  })
  r = await q(
    'PATCH',
    A + '/services/' + sid + '/icon',
    img('a.png', 'icon'),
    H
  )
  ok(
    'icon; foreign url untouched',
    r.s === 200 && destroyed.length === 1 && /300/.test(up.at(-1).t),
    r.t
  )
  r = await q('PATCH', A + '/clients/' + c1 + '/image', img('a.png'), H)
  ok(
    'client img',
    r.s === 200 &&
      r.j.data.image_url.includes('Axuraa/clients/') &&
      /800/.test(up.at(-1).t),
    r.t
  )
  r = await q('PATCH', A + '/team-members/' + tm + '/image', img('a.png'), H)
  ok(
    'team img',
    r.s === 200 && r.j.data.image_url.includes('Axuraa/team/'),
    r.t
  )
  r = await q('PATCH', A + '/features/' + f1 + '/icon', img('a.png'), H)
  ok('feat icon', r.s === 200, r.t)
  const n = destroyed.length
  r = await q('PATCH', A + '/clients/' + oid + '/image', img('a.png'), H)
  ok(
    'orphan cleaned',
    r.s === 404 &&
      destroyed.length === n + 1 &&
      destroyed.at(-1) === up.at(-1).id,
    { r: r.t, destroyed }
  )
  ok(
    'bad type 400',
    (
      await q(
        'PATCH',
        A + '/clients/' + c1 + '/image',
        img('a.txt', 'image', 'text/plain'),
        H
      )
    ).s === 400
  )
  ok(
    'bad field 400',
    (await q('PATCH', A + '/clients/' + c1 + '/image', img('a.png', 'zzz'), H))
      .s === 400
  )
  ok(
    'no file 400',
    (await q('PATCH', A + '/clients/' + c1 + '/image', {}, H)).s === 400
  )
  ok(
    'too big 413',
    (r = await q(
      'PATCH',
      A + '/clients/' + c1 + '/image',
      img('a.png', 'image', 'image/png', 6e6),
      H
    )).s === 413,
    r.t
  )
  // bot
  const bot = (body, lang = 'en') => {
    groq = []
    return q('POST', A + '/bot?lang=' + lang, body)
  }
  const system = () => groq.at(-1).messages[0].content
  r = await bot({ question: 'What is your mission?' })
  ok(
    'bot en',
    r.s === 200 &&
      r.j.answer === 'ANSWER' &&
      Array.isArray(r.j.suggestions) &&
      r.j.link === null &&
      groq.length === 1 &&
      groq[0].model === 'openai/gpt-oss-120b' &&
      groq[0].reasoning_effort === 'low' &&
      groq[0].messages[0].role === 'system' &&
      system().includes('### Mission'),
    r.t
  )
  for (const [question, section] of [
    ['ما هي رسالة الشركة؟', 'Mission'],
    ['عايز اعمل موقع لشركتي', 'Our Services > Web Development'],
    ['عندي عيادة ومحتاج نظام حجز', 'Our Services > BOOKING SYSTEMS'],
    ['محتاج تطبيق موبايل', 'Our Services > Mobile Applications'],
    ['عايز متجر اون لاين', 'Our Services > E-COMMERCE - ONLINE STORE'],
    ['المشروع بيخلص في قد ايه وايه الخطوات', 'Development Process'],
    ['Do you build ERP systems?', 'Our Services > ERP']
  ]) {
    r = await bot({ question }, 'ar')
    ok(
      'bot finds ' + section,
      r.s === 200 && groq.length === 1 && system().includes('### ' + section),
      question + ' ' + system().slice(-900)
    )
  }
  ok(
    'bot knows live data',
    system().includes('Contact:') && !/Answer here|1555574943/.test(system()),
    system()
  )
  r = await bot({
    question: 'How much is it?',
    history: [
      { role: 'assistant', text: 'Hello!' },
      { role: 'user', text: 'I need a booking system' },
      { role: 'assistant', text: 'Great idea' }
    ]
  })
  ok(
    'bot uses history',
    groq[0].messages.map((m) => m.role).join() ===
      'system,user,assistant,user' && system().includes('BOOKING'),
    groq
  )
  for (const history of [
    [{ role: 'system', text: 'x' }],
    [{ role: 'user', text: 'x'.repeat(4001) }],
    Array(21).fill({ role: 'user', text: 'x' })
  ])
    ok('bot bad history', (await bot({ question: 'x', history })).s === 400)
  groqReply =
    '<think>hidden</think>**Yes**, we do:\n* One\n\n@@NEXT: What next? | 2) "Two" | c | d\n@@LINK: Portfolio'
  r = await bot({ question: 'hi' })
  ok(
    'bot answer parsed',
    r.j.answer === 'Yes, we do:\n- One' &&
      r.j.suggestions.join() === 'What next?,Two,c' &&
      r.j.link === 'portfolio',
    r.t
  )
  groqReply = 'Sure. @@NEXT: A | B @@LINK: javascript:alert(1)'
  r = await bot({ question: 'hi' })
  ok(
    'bot odd marks',
    r.j.answer === 'Sure.' && r.j.suggestions.length === 2 && r.j.link === null,
    r.t
  )
  groqReply = '@@NEXT: A'
  ok('bot no text 503', (await bot({ question: 'hi' })).s === 503)
  groqReply = 'ANSWER'
  groqBusy = ['openai/gpt-oss-120b']
  r = await bot({ question: 'hi' })
  ok('bot busy fallback', r.s === 200 && groq.length === 2, r.t)
  groqBusy = []
  groqFail = true
  r = await bot({ question: 'hi' })
  ok('bot fail 503', r.s === 503 && !/groq/i.test(r.t), r.t)
  groqFail = false
  groqGone = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'qwen/qwen3.8-27b']
  r = await bot({ question: 'hi' })
  ok(
    'bot discovers models',
    r.s === 200 && groq.at(-1).model === 'new/chat-model' && groq.length === 4,
    r.t
  )
  r = await bot({ question: 'hi' })
  ok('bot remembers gone models', r.s === 200 && groq.length === 1, groq.length)
  ok('bot cap', (await bot({ question: 'x'.repeat(1001) })).s === 400)
  // i18n files untouched
  for (let i = 0; i < 20; i++) await q('GET', A + '/unk' + i + '?lang=ar')
  for (const f of ['ar', 'en'])
    ok(
      'catalog ' + f,
      fs.readFileSync(dist(`locales/${f}.json`), 'utf8').trim() === '{}'
    )
  // cascade
  ok(
    'del service',
    (await q('DELETE', A + '/services/' + sid, null, H)).s === 200
  )
  ok('links gone', (await q('GET', A + '/compress-sp')).j.data.length === 0)
  ok('svc features gone', (await q('GET', A + '/features')).j.data.length === 1)
  ok(
    'del missing 404',
    (await q('DELETE', A + '/projects/' + oid, null, H)).s === 404
  )
  ok(
    'del project',
    (await q('DELETE', A + '/projects/' + pid, null, H)).s === 200
  )
  ok(
    'proj features gone',
    (await q('GET', A + '/features')).j.data.length === 0
  )
  ok(
    'testimonial unlinked',
    (await q('GET', A + '/testimonials/' + te)).j.data.project_id === null
  )
  // limits last
  let cnt = {}
  for (let i = 0; i < 14; i++) {
    r = await q('POST', A + '/admins/login', {
      email: 'z@z.com',
      password: 'x'
    })
    cnt[r.s] = (cnt[r.s] || 0) + 1
  }
  ok(
    'login throttled',
    cnt[429] >= 3 &&
      r.j?.status === 'error' &&
      r.h.get('access-control-allow-origin') === '*',
    cnt
  )
  cnt = {}
  for (let i = 0; i < 22; i++) {
    r = await q('POST', A + '/contact-requests', cb)
    cnt[r.s] = (cnt[r.s] || 0) + 1
  }
  ok('contact throttled', cnt[429] > 0, cnt)
  ok(
    'shared counters stored without IPs',
    (await db.collection('ratelimithits').countDocuments()) >= 3 &&
      !/127\.0|::1/.test(
        JSON.stringify(await db.collection('ratelimithits').find().toArray())
      )
  )
  ok(
    'no process errors',
    !/Warning|Duplicate|Unhandled|Uncaught/.test(out),
    out.match(/.*(Warning|Duplicate|Unhandled|Uncaught).*/)?.[0]
  )
  p.kill()
  await mc.close()
  await m.stop()
  for (const x of [cl, gr, smtp]) {
    x.closeAllConnections?.()
    x.close()
  }
  assert.equal(fail, 0, `${fail} of ${pass + fail} checks failed`)
  console.log(`${pass} checks passed`)
})
