<script lang="ts" setup>
const props = defineProps<{
  movie: any
  inWatchlist?: boolean
}>()

const emit = defineEmits<{
  add: [movie: any]
  remove: [movie: any]
}>()

const posterUrl = computed(() =>
  props.movie.poster_path
    ? `https://image.tmdb.org/t/p/w200${props.movie.poster_path}`
    : 'https://placehold.co/200x300?text=No+Image'
)

const year = computed(() =>
  props.movie.release_date ? props.movie.release_date.substring(0, 4) : 'N/A'
)
</script>

<template>
  <div class="card h-100 shadow-sm border-secondary">
    <img :src="posterUrl" class="card-img-top" style="height:220px;object-fit:cover;" :alt="movie.title" />
    <div class="card-body d-flex flex-column">
      <h6 class="card-title">{{ movie.title }}</h6>
      <small class="text-muted mb-2">{{ year }}</small>
      <div class="mt-auto">
        <button v-if="!inWatchlist" @click="emit('add', movie)" class="btn btn-warning btn-sm w-100">
          <i class="fa-solid fa-plus me-1"></i>Add to Watchlist
        </button>
        <button v-else @click="emit('remove', movie)" class="btn btn-outline-danger btn-sm w-100">
          <i class="fa-solid fa-trash me-1"></i>Remove
        </button>
      </div>
    </div>
  </div>
</template>
