<template>
    <nav class="navbar navbar-expand-lg bg-dark navbar-dark px-4">
        <div class="container">
            <a class="navbar-brand" href="#">
                💼 Job Portal
            </a>
            <div class="ms-auto">
                <router-link to="/" class="nav-link d-inline text-white me-3">
                    Home
                </router-link>

                <!-- <router-link to="/jobs/:id" class="nav-link d-inline text-white">
                    Jobs
                </router-link> -->
            </div>
        </div>
    </nav>
</template>

<script>
export default {
    name: 'NavBar',
    data() {
        return {

        }
    }
}
</script>
