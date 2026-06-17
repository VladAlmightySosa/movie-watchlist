export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const state = crypto.randomUUID()

  setCookie(event, 'github_oauth_state', state, {
    httpOnly: true,
    sameSite: 'lax',
    secure: true,
    path: '/',
    maxAge: 10 * 60
  })

  const params = new URLSearchParams({
    client_id: config.public.githubClientId,
    redirect_uri: config.public.githubRedirectUrl,
    scope: 'read:user user:email',
    state
  })

  return sendRedirect(event, `https://github.com/login/oauth/authorize?${params.toString()}`)
})
