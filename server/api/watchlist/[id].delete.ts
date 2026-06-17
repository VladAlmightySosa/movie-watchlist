import { AppDataSource } from '~~/server/db/data-source'
import { Watchlist } from '~~/server/db/entities/Watchlist'
import { User } from '~~/server/db/entities/User'

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event)
  if (!session?.user) throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })

  const id = Number(getRouterParam(event, 'id'))

  const userRepo = AppDataSource.getRepository(User)
  const user = await userRepo.findOneBy({ githubId: session.user.id })
  if (!user) throw createError({ statusCode: 404, statusMessage: 'User not found' })

  const repo = AppDataSource.getRepository(Watchlist)
  const entry = await repo.findOne({
    where: { watchlistId: id, user: { userId: user.userId } }
  })

  if (!entry) throw createError({ statusCode: 404, statusMessage: 'Entry not found' })

  await repo.remove(entry)
  return { ok: true }
})
