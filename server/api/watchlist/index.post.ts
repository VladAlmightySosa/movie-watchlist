import { AppDataSource } from '~~/server/db/data-source'
import { Watchlist } from '~~/server/db/entities/Watchlist'
import { User } from '~~/server/db/entities/User'

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event)
  if (!session?.user) throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })

  const body = await readBody(event)
  const { tmdbMovieId, movieTitle, posterPath, releaseYear } = body

  if (!tmdbMovieId || !movieTitle) {
    throw createError({ statusCode: 400, statusMessage: 'Missing required fields' })
  }

  const userRepo = AppDataSource.getRepository(User)
  const user = await userRepo.findOneBy({ githubId: session.user.id })
  if (!user) throw createError({ statusCode: 404, statusMessage: 'User not found' })

  const repo = AppDataSource.getRepository(Watchlist)

  const existing = await repo.findOne({
    where: { tmdbMovieId, user: { userId: user.userId } }
  })
  if (existing) throw createError({ statusCode: 409, statusMessage: 'Already in watchlist' })

  const entry = repo.create({ tmdbMovieId, movieTitle, posterPath, releaseYear, user })
  return await repo.save(entry)
})
