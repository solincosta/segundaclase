<template>
  <div>
    <h1>{{ mensaje }}</h1>
  </div>
</template>

<script>
export default {
    name: "MessageComponent",
    props:{
       mensaje: String 
    }
}
</script>

<style>

</style>