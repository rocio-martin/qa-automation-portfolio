import { test, expect } from '@playwright/test';
 
test.describe('TodoMVC', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/#/');
  });
 
  test('agrega tres tareas', async ({ page }) => {
    const nuevaTarea = page.getByRole('textbox', { name: 'What needs to be done?' });
    // TODO 1: agrega "comprar leche", "comprar pan" y "comprar lavatrastes" (fill + press Enter)
    // TODO 2: aserción de conteo: hay 3 tareas
    // TODO 3: aserción de texto: la primera dice "comprar leche"
  });
 
  test('marca una tarea como completada', async ({ page }) => {
    // TODO: agrega 1 tarea, márcala y verifica que la casilla quedó marcada (toBeChecked)
  });
 
  test('el filtro Active muestra solo las pendientes', async ({ page }) => {
    // TODO: agrega 3, marca 2, abre Active y verifica que queda 1 con el texto correcto
  });
});