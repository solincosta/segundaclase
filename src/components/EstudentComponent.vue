<template>
    <div class="carta">
        <h2>Nombre: {{ nombre }}</h2>
        <h3>Edad: {{ edad }}</h3>
        <p>{{ activo }}</p>
    </div>
</template>

<script>
export default {
    props: {
        nombre: String,
        edad: Number,
        activo: Boolean
    }
}
</script>

<style scoped>
.carta{
    border: solid red 2px;
    border-radius: 1rem;
    display: flex;
    flex-direction: column;
    gap: 10px;
}
</style>