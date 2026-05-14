import { seedDefaultPillars } from './seed'

async function main() {
  const userId = 'user_3Dg0wGjbXAYnoLIDT3hdKv1iy1t'
  console.log('Seeding pillars for user:', userId)
  await seedDefaultPillars(userId)
  console.log('Done!')
  process.exit(0)
}

main().catch(console.error)
