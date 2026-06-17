<script lang="ts" setup>
const { loggedIn, user } = useUserSession() as { loggedIn: Ref<boolean>, user: Ref<any> }
const router = useRouter()

useHead({ title: 'Account :: MovieWatchlist' })

const { data: watchlist, refresh } = useFetch<any[]>('/api/watchlist')

onMounted(() => { if (!loggedIn.value) router.push('/') })
watch(loggedIn, () => { if (!loggedIn.value) router.push('/') })

async function removeMovie(id: number, title: string) {
  await $fetch(`/api/watchlist/${id}`, { method: 'DELETE' })
  await refresh()
}

const posterUrl = (path: string | null) =>
  path ? `https://image.tmdb.org/t/p/w92${path}` : 'https://placehold.co/92x138?text=N/A'
</script>

<template>
  <div class="row justify-content-center">
    <div class="col-lg-8">

      <div class="card shadow-sm mb-4 border-secondary">
        <div class="card-body d-flex align-items-center gap-3">
          <img :src="user?.avatar" class="rounded-circle border border-secondary"
            style="width:72px;height:72px;object-fit:cover;" />
          <div>
            <h5 class="mb-1">
              <i class="fa-brands fa-github me-2 text-light"></i>
              {{ user?.displayName || user?.username }}
            </h5>
            <div class="text-muted small">
              <i class="fa-solid fa-at me-1"></i>{{ user?.username }}
            </div>
            <div class="text-muted small" v-if="user?.email">
              <i class="fa-solid fa-envelope me-1"></i>{{ user?.email }}
            </div>
          </div>
        </div>
      </div>

      <h5 class="mb-3"><i class="fa-solid fa-bookmark me-2 text-warning"></i>My Watchlist</h5>

      <div class="card border-secondary shadow-sm" v-if="watchlist && watchlist.length > 0">
        <div class="card-body p-0">
          <table class="table table-dark table-hover mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Poster</th>
                <th>Title</th>
                <th>Year</th>
                <th>Added</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="entry in watchlist" :key="entry.watchlistId">
                <td>{{ entry.watchlistId }}</td>
                <td>
                  <img :src="posterUrl(entry.posterPath)" style="height:46px;border-radius:4px;" />
                </td>
                <td>{{ entry.movieTitle }}</td>
                <td>{{ entry.releaseYear || 'N/A' }}</td>
                <td>{{ new Date(entry.addedAt).toLocaleDateString() }}</td>
                <td>
                  <button @click="removeMovie(entry.watchlistId, entry.movieTitle)"
                    class="btn btn-sm btn-outline-danger">
                    <i class="fa-solid fa-trash"></i>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card border-secondary shadow-sm" v-else>
        <div class="card-body text-center text-muted py-5">
          <i class="fa-solid fa-film fa-2x mb-2"></i>
          <p>Your watchlist is empty. <RouterLink to="/">Search for movies</RouterLink> to add some!</p>
        </div>
      </div>

    </div>
  </div>
</template>
