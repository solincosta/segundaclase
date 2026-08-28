<template>
  <div class="home">
    <menu-component></menu-component>
    <ComponentDefault></ComponentDefault>
    <h1>Esta es la vista del HOME</h1>
    <div class="container">

      <CardComponent v-for="est in estudiantes" :key="est.cedula" 
                      :imagen="est.urlImage" 
                      :nombre="est.nombre" 
                      :parrafo="est.info" 
                      :edad="est.edad">
      </CardComponent>


      <!-- <CardComponent :imagen="juan.urlImage" :nombre="juan.nombre" :parrafo="juan.info" :edad="juan.edad">
      </CardComponent>

      <CardComponent :imagen="theo.urlImage" :nombre="theo.nombre" :parrafo="theo.info" :edad="theo.edad">
      </CardComponent> -->

      <!-- <input v-model="txtNombre" type="text">
      <h1>{{ txtNombre }}</h1> -->
      <!-- <button @click="saludar">SALUDAR</button> -->


      <!-- <CardComponent imagen="https://primefaces.org/cdn/primevue/images/card-vue.jpg" nombre="Theo"
        parrafo="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque quas! ">
      </CardComponent>
      <CardComponent imagen="https://primefaces.org/cdn/primevue/images/card-vue.jpg" nombre="Rolon"
        parrafo="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque quas! ">
      </CardComponent>

      <CardComponent imagen="https://primefaces.org/cdn/primevue/images/card-vue.jpg" nombre="Oscar"
        parrafo="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque quas! ">
      </CardComponent>

      <CardComponent imagen="https://primefaces.org/cdn/primevue/images/card-vue.jpg" nombre="REguillo"
        parrafo="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque quas! ">
      </CardComponent> -->

      <!-- <CardComponent
       imagen=""
       nombre=""
       parrafo="">
      </CardComponent> -->


    </div>
  </div>
</template>
<script>


export default {
  name: 'HomeView',
  components: {
  },

  data() {
    return {
      estudiantes: [
        {
          cedula: 1082999111,
          urlImage: "https://primefaces.org/cdn/primevue/images/card-vue.jpg",
          nombre: "Juan Esteban!",
          edad: 21,
          info: "Esta es la información correspondiente a Juan Esteban",
        },
        {
          cedula: 1082999000,
          urlImage: "https://primefaces.org/cdn/primevue/images/card-vue.jpg",
          nombre: "Santiago Guerra",
          edad: 17,
          info: "Esta es la información correspondiente a Theo Guerra",
        },
        {
          cedula: 1082999222,
          urlImage: "https://primefaces.org/cdn/primevue/images/card-vue.jpg",
          nombre: "Reguillo",
          edad: 23,
          info: "Esta es la información correspondiente a Reguillo",
        }
      ],





    }

  },

  methods: {
    saludar: function () {
      alert("HOLA: " + this.txtNombre);
    },
  },

}
</script>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-content: center;
  border: solid purple 2px;
}

.container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
  width: 85%;
  margin: 1rem auto;
}
</style>
