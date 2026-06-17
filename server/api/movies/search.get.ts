export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const query = getQuery(event)
  const term = (query.term as string) || ''

  if (!term) return { results: [] }

  const res = await $fetch<any>(`https://api.themoviedb.org/3/search/movie`, {
    params: {
      api_key: config.tmdbApiKey,
      query: term,
      language: 'en-US',
      page: 1
    }
  })

  return res
})
