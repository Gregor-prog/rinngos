if (require('node:fs').existsSync('.env')) process.loadEnvFile('.env');
const { PrismaClient, Role } = require('@prisma/client');
const bcrypt = require('bcrypt');

async function main() {
  const email = process.env.BOOTSTRAP_ADMIN_EMAIL?.trim().toLowerCase();
  const fullName = process.env.BOOTSTRAP_ADMIN_NAME?.trim();
  const password = process.env.BOOTSTRAP_ADMIN_PASSWORD;
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !fullName || !password || password.length < 12) throw new Error('Set a valid BOOTSTRAP_ADMIN_EMAIL, BOOTSTRAP_ADMIN_NAME and a password of at least 12 characters in this process.');
  const prisma = new PrismaClient();
  try {
    if (await prisma.user.findFirst({ where: { role: Role.SUPER_ADMIN } })) throw new Error('A super administrator already exists. Use authenticated administration.');
    await prisma.user.create({ data: { email, fullName, passwordHash: await bcrypt.hash(password, 12), role: Role.SUPER_ADMIN } });
    console.log('Administrator created. Remove the temporary bootstrap variables.');
  } finally { await prisma.$disconnect(); }
}
main().catch((error) => { console.error(error.message.startsWith('Set a valid') || error.message.startsWith('A super') ? error.message : 'Administrator setup failed. Check database connectivity and account uniqueness.'); process.exitCode = 1; });
