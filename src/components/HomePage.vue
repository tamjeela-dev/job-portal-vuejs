<template>

    <NavBar />
    <br>
    <h1 class="text-center mt-4">Welcome to Our Job Portal</h1>

    <p class="text-center text-muted">
        Find your dream remote job from companies around the world.
    </p>
    <br>
    <div v-if="loading">
        Loading Jobs...
    </div>
    <div v-else-if="error">
        {{ error }}
    </div>
    <div v-else class="container">
        <div class="row">
            <div class="col-md-4 mb-4">
                <input type="text" v-model="search" placeholder="Search jobs here...">
            </div>
            <div class="col-md-4">
                <input type="text" v-model="city" placeholder="Search by city...">
            </div>
            <div class="col-md-4">
                <input type="text" v-model="company" placeholder="Search by Company...">
            </div>
        </div>
        <div class="row g-4">
            <div class="col-12 col-sm-6 col-md-4 mb-2" v-for="job in FilterJobs" :key="job.id">
                <div class="card h-100">
                    <div class="card-body">
                        <h3>{{ job.jobTitle }}</h3>
                        <h4>{{ job.companyName }}</h4>
                        <p v-html="job.jobDescription.slice(0, 129)"></p>
                        <h4>{{ job.jobGeo }}</h4>
                        <p>{{ job.jobLevel }}</p> <br>
                        <div class="btn">
                            <router-link :to="`jobs/${job.id}`">
                                View Details
                            </router-link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>

import axios from 'axios';
import NavBar from './NavBar.vue';

export default {
    name: 'HomePage',
    components: {
        NavBar
    },
    data() {
        return {
            jobs: [],
            search: '',
            city: '',
            company: '',
            error: '',
            loading: true,
        }
    },
    computed: {
        FilterJobs() {
            if (this.search === '' && this.city === '' && this.company === '') {
                return this.jobs
            }

            return this.jobs.filter(job => {
                const matchSearch = job.jobTitle
                    .toLowerCase()
                    .includes(this.search.toLowerCase());
                const matchCity = job.jobGeo
                    .toLowerCase().includes(this.city.toLowerCase());
                const matchCompany = job.companyName
                    .toLowerCase().includes(this.company.toLowerCase());
                return matchSearch && matchCity && matchCompany
            })



        },
    },
    async mounted() {
        try {
            const result = await axios.get('https://jobicy.com/api/v2/remote-jobs')
            this.jobs = result.data.jobs.slice(0, 6)
            console.log(result.data);
            console.log(this.jobs);
            this.loading = false
        }
        catch (error) {
            this.error = 'Failed to load data'
            this.loading = false

        }
    }
}
</script>

<style>
.btn a {
    color: white;
    text-decoration: none;
    background-color: blue;
    padding: 10px;
    border-radius: 5px;
}

.card {
    transition: 0.3s ease;
}

.card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}
</style>