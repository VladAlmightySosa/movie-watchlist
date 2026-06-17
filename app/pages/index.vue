<script lang="ts" setup>
const { loggedIn } = useUserSession() as { loggedIn: Ref<boolean> }

const input = ref('')
const search = ref('')
const results = ref<any[]>([])
const loading = ref(false)
const error = ref('')
const watchlist = ref<any[]>([])
const toast = ref('')

useHead({ title: 'Home :: MovieWatchlist' })

const { data: wl } = useFetch<any[]>('/api/watchlist')
watch(wl, (v) => { if (v) watchlist.value = v }, { immediate: true })

const watchlistIds = computed(() => new Set(watchlist.value.map((w) => w.tmdbMovieId)))

async function onSearch() {
  search.value = input.value
  if (!search.value) return
  loading.value = true
  error.value = ''
  try {
    const res = await $fetch<any>(`/api/movies/search?term=${encodeURIComponent(search.value)}`)
    results.value = res.results || []
  } catch {
    error.value = 'Failed to search movies.'
  } finally {
    loading.value = false
  }
}

async function addToWatchlist(movie: any) {
  if (!loggedIn.value) { navigateTo('/api/auth/github'); return }
  try {
    const entry = await $fetch('/api/watchlist', {
      method: 'POST',
      body: {
        tmdbMovieId: movie.id,
        movieTitle: movie.title,
        posterPath: movie.poster_path,
        releaseYear: movie.release_date?.substring(0, 4)
      }
    })
    watchlist.value.push(entry as any)
    showToast(`"${movie.title}" added to watchlist!`)
  } catch (e: any) {
    if (e?.statusCode === 409) showToast('Already in your watchlist')
    else showToast('Failed to add movie')
  }
}

async function removeFromWatchlist(movie: any) {
  const entry = watchlist.value.find((w) => w.tmdbMovieId === movie.id)
  if (!entry) return
  await $fetch(`/api/watchlist/${entry.watchlistId}`, { method: 'DELETE' })
  watchlist.value = watchlist.value.filter((w) => w.watchlistId !== entry.watchlistId)
  showToast(`"${movie.title}" removed from watchlist`)
}

function showToast(msg: string) {
  toast.value = msg
  setTimeout(() => { toast.value = '' }, 3000)
}
</script>

<template>
  <div>
    <div class="text-center mb-4">
      <h1 class="display-6 fw-bold"><i class="fa-solid fa-clapperboard me-2 text-warning"></i>Find Movies</h1>
      <p class="text-muted">Search and add movies to your personal watchlist</p>
    </div>

    <form class="d-flex justify-content-center mb-4 gap-2" @submit.prevent="onSearch">
      <input v-model="input" type="text" class="form-control w-50" placeholder="Search movies..." />
      <button type="submit" class="btn btn-warning">
        <i class="fa-solid fa-magnifying-glass"></i>
      </button>
    </form>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-warning"></div>
    </div>

    <div v-else-if="error" class="alert alert-danger">{{ error }}</div>

    <div v-else-if="results.length" class="row row-cols-2 row-cols-md-4 row-cols-lg-5 g-3">
      <div class="col" v-for="movie in results" :key="movie.id">
        <MovieCard
          :movie="movie"
          :inWatchlist="watchlistIds.has(movie.id)"
          @add="addToWatchlist"
          @remove="removeFromWatchlist"
        />
      </div>
    </div>

    <div v-if="toast" class="position-fixed bottom-0 end-0 p-3" style="z-index:9999">
      <div class="toast show align-items-center text-bg-success border-0">
        <div class="d-flex">
          <div class="toast-body">{{ toast }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
