import { AppDataSource } from '~~/server/db/data-source'
import { Watchlist } from '~~/server/db/entities/Watchlist'
import { User } from '~~/server/db/entities/User'

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event)
  if (!session?.user) throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })

  const userRepo = AppDataSource.getRepository(User)
  const user = await userRepo.findOneBy({ githubId: session.user.id })
  if (!user) throw createError({ statusCode: 404, statusMessage: 'User not found' })

  const repo = AppDataSource.getRepository(Watchlist)
  return await repo.find({
    where: { user: { userId: user.userId } },
    order: { addedAt: 'DESC' }
  })
})
