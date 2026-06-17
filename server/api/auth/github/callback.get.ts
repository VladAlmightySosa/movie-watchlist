import { AppDataSource } from '~~/server/db/data-source'
import { User } from '~~/server/db/entities/User'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const query = getQuery(event)

  const code = query.code as string
  const state = query.state
  const savedState = getCookie(event, 'github_oauth_state')
  deleteCookie(event, 'github_oauth_state')

  if (!code || state !== savedState) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid OAuth state' })
  }

  const tokenRes = await $fetch<any>('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: {
      client_id: config.public.githubClientId,
      client_secret: config.githubClientSecret,
      code,
      redirect_uri: config.public.githubRedirectUrl
    }
  })

  const githubUser = await $fetch<any>('https://api.github.com/user', {
    headers: {
      Authorization: `Bearer ${tokenRes.access_token}`,
      'User-Agent': 'movie-watchlist-app'
    }
  })

  const emailsRes = await $fetch<any[]>('https://api.github.com/user/emails', {
    headers: {
      Authorization: `Bearer ${tokenRes.access_token}`,
      'User-Agent': 'movie-watchlist-app'
    }
  })

  const primaryEmail = emailsRes.find((e: any) => e.primary)?.email ?? null

  const repo = AppDataSource.getRepository(User)
  const existing = await repo.findOneBy({ githubId: String(githubUser.id) })

  if (existing) {
    existing.userName = githubUser.login
    existing.displayName = githubUser.name ?? githubUser.login
    existing.avatarUrl = githubUser.avatar_url
    existing.email = primaryEmail
    existing.lastLoginAt = new Date()
    await repo.save(existing)
  } else {
    await repo.save({
      githubId: String(githubUser.id),
      userName: githubUser.login,
      displayName: githubUser.name ?? githubUser.login,
      avatarUrl: githubUser.avatar_url,
      email: primaryEmail,
      registeredAt: new Date(),
      lastLoginAt: new Date()
    })
  }

  await setUserSession(event, {
    user: {
      id: String(githubUser.id),
      username: githubUser.login,
      displayName: githubUser.name ?? githubUser.login,
      email: primaryEmail,
      avatar: githubUser.avatar_url
    }
  })

  return sendRedirect(event, '/account')
})
