const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.route('**/api/**', route => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/api/users/me') return route.fulfill({ status: 401, json: { error: 'x' } });
    if (path === '/api/members') return route.fulfill({ json: { members: [
      { id: 'a', name: 'Laura', last_name: 'Urueña', role: 'visitante', status: 'activo', visible_publicly: true },
      { id: 'b', name: 'Root', last_name: 'Admin', role: 'admin', status: 'activo', visible_publicly: true },
      { id: 'c', name: 'Ana', last_name: 'Docente', role: 'docente', status: 'activo', visible_publicly: true, formation: 'PhD' },
      { id: 'd', name: 'Luis', last_name: 'Estudiante', role: 'estudiante', status: 'activo', visible_publicly: true, formation: 'Pregrado' },
    ] } });
    if (path === '/api/seedbeds') return route.fulfill({ json: { seedbeds: [] } });
    return route.fulfill({ json: { members: [], seedbeds: [], projects: [], events: [], pages: [], links: [], reviews: [] } });
  });
  await page.goto('http://localhost:4200/integrantes', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const text = await page.evaluate(() => document.body.innerText);
  for (const name of ['Laura Urueña', 'Root Admin', 'Ana Docente', 'Luis Estudiante']) {
    console.log(`${name}: ${text.includes(name) ? 'VISIBLE' : 'oculto'}`);
  }
  await browser.close();
})();
