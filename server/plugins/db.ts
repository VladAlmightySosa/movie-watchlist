import { AppDataSource } from '../db/data-source'

export default defineNitroPlugin(async () => {
  await AppDataSource.initialize()
  console.log('Database connected')
})
