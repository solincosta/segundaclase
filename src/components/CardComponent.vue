<template>
    <div class="card">
        <img class="image-card" :src="imagen" alt="">
        <h3>{{ nombre }}</h3>
        <p>{{ parrafo }}</p>

        <span v-if="edad >=18" class="mayor">Mayor de edad</span>
        <span v-else class="menor">Menor de edad</span>
        
        <button class="boton-card">Save</button>
    </div>
</template>

<script>
export default {
    props: {
        imagen: String,
        nombre: String,
        parrafo: String,
        edad: Number
    }
}
</script>

<style scoped>
.card {
    height: 450px;
    width: 350px;
    box-shadow: rgba(0, 0, 0, 0.44) 0px 3px 8px;
    border-radius: 15px;
    display: flex;
    flex-direction: column;
}

.image-card {
    width: 100%;
    border-radius: 15px 15px 0 0;
}

.boton-card {
    background: rgb(16, 188, 129);
    color: #FFF;
    padding: 1rem;
    border: none;
}

.mayor{
 padding: 1rem 0;
 font-size: 1.3rem;
 background-color: green;
 color: white;
 
}
.menor{
 padding: 1rem 0;
 font-size: 1.3rem;
 background-color: red;
 color: white;

}


</style>