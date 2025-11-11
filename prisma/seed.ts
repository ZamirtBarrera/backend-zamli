import { PrismaClient, RoleName, TipoMedida } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10);

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@supermercado.com' },
    update: {},
    create: {
      nombre: 'Admin',
      apellido: 'Principal',
      email: 'admin@supermercado.com',
      password: hashedPassword,
      role: RoleName.ADMIN,
    },
  });

  const category = await prisma.category.upsert({
    where: { nombre: 'Lácteos' },
    update: {},
    create: {
      nombre: 'Lácteos',
    },
  });

  await prisma.product.upsert({
    where: { codigoBarras: '7701234567890' },
    update: {},
    create: {
      nombre: 'Leche Entera 1L',
      codigoBarras: '7701234567890',
      descripcion: 'Leche entera pasteurizada 1 litro',
      precio: '1.25',
      stockActual: 100,
      stockMinimo: 20,
      tipoMedida: TipoMedida.UNIDAD,
      categoryId: category.id,
    },
  });

  console.log('Seed completado. Usuario admin:', adminUser.email);
}

main()
  .catch((error) => {
    console.error('Error durante el seed', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

