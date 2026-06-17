<script lang="ts" setup>
const { loggedIn, user } = useUserSession() as { loggedIn: Ref<boolean>, user: Ref<any> }

async function logout() {
  await $fetch('/api/auth/logout', { method: 'POST' })
  navigateTo('/')
  location.reload()
}
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary mb-4">
    <div class="container">
      <RouterLink class="navbar-brand" to="/">
        <i class="fa-solid fa-film me-2 text-warning"></i>MovieWatchlist
      </RouterLink>
      <div class="d-flex align-items-center gap-3">
        <RouterLink v-if="loggedIn" to="/account" class="btn btn-outline-light btn-sm">
          <img :src="user?.avatar" class="rounded-circle me-1" style="width:20px;height:20px;object-fit:cover;" />
          {{ user?.displayName || user?.username }}
        </RouterLink>
        <a v-if="!loggedIn" href="/api/auth/github" class="btn btn-outline-light btn-sm">
          <i class="fa-brands fa-github me-1"></i>Login with GitHub
        </a>
        <button v-else @click="logout" class="btn btn-outline-danger btn-sm">
          <i class="fa-solid fa-right-from-bracket me-1"></i>Logout
        </button>
      </div>
    </div>
  </nav>
  <div class="container pb-5">
    <NuxtPage />
  </div>
</template>
