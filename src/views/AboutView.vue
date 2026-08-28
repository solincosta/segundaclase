<template>
  <div class="about">
    <h1>Esta es la Vista del About</h1>
    <menu-component>
    </menu-component>

    <EstudentComponent
     nombre="Theo"
     edad="20"
     activo="true">
    </EstudentComponent>
    <EstudentComponent
     nombre="Agudelo"
     edad="18"
     activo="true">
    </EstudentComponent>
  </div>
</template>
<script>


export default {
  name: 'HomeView',
  components: {

  }
}
</script>