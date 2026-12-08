import { test } from '@playwright/test';
 
interface Usuario {
  nombre: string;
  edad: number;
}
 
const usuarios: Usuario[] = [
  { nombre: 'Ana', edad: 28 },
  { nombre: 'Luis', edad: 35  },
  { nombre: 'Marta', edad: 41 },
];
 
const saludar = (u: Usuario): string => `Hola ${u.nombre}, tienes ${u.edad} años`;
 
test('práctica de TypeScript', async () => {
  const mayores = usuarios.filter(u => u.edad > 30);
  mayores.forEach(u => console.log(saludar(u)));
 
  await new Promise(resolve => setTimeout(resolve, 500));
  console.log('Pasaron 500 ms');
});