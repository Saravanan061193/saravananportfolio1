import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import fs from 'fs'

const prisma = new PrismaClient()

async function main() {
  // Check if admin exists
  const adminExists = await prisma.admin.findUnique({
    where: { username: 'admin' }
  })

  if (!adminExists) {
    const hashedPassword = await bcrypt.hash('admin123', 10)
    await prisma.admin.create({
      data: {
        username: 'admin',
        password: hashedPassword,
      }
    })
    console.log('✅ Admin user created with username: admin, password: admin123')
  }

  // Check if content exists
  const contentExists = await prisma.portfolioContent.findUnique({
    where: { id: 1 }
  })

  if (!contentExists) {
    // We will initialize it with an empty object for now or static text
    // The UI will use content.ts by default until this is populated
    await prisma.portfolioContent.create({
      data: {
        id: 1,
        content: JSON.stringify({ message: "Empty content initial" })
      }
    })
    console.log('✅ Initial portfolio content record created')
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
