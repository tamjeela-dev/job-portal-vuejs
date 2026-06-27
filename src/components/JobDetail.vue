<template>
    <section>
        <h1 class="ml-4">Job details</h1> <br><br>
        <div class="container">
            <div class="row">
                <div class="col-md-4" >
                    <div class="card">
                        <div class="card-body">
                             <h1 v-if="job">
                                {{ job.jobTitle }}
                             </h1>
                             <h4 v-if="job">{{ job.jobGeo }}</h4>
                              <p v-if="job">{{ job.jobType[0] }}</p>
                              <p v-if="job">{{ job.pubDate }}</p>
                              <div class="btn">
                                  <router-link to="/"><- Back to Home</router-link>
                              </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>


<script>
import axios from 'axios';

export default {
    name: 'JobDetail',
    data() {
        return {
            job: null
        }
    },
 async mounted() {
    const id = this.$route.params.id
    console.log(id)
    const result = await axios.get(`https://jobicy.com/api/v2/remote-jobs`)
    this.job = result.data.jobs.find(job => job.id === Number(id));
    console.log(result.data.jobs)
 }

}
</script>

<style scoped>
.btn a{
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
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);
}
</style>