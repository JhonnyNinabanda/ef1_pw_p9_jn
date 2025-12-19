<template>
  <div class="container">
    <BuscarCandidato :agregarCandidato="agregar" />
    <ListaCandidatos :candidatos="lista" />
  </div>
</template>

<script>
import BuscarCandidato from "../components/BuscarCandidato.vue";
import ListaCandidatos from "../components/ListaCandidatos.vue";

export default {
  components: {
    BuscarCandidato,
    ListaCandidatos
  },
  data() {
    return {
      lista: []
    };
  },
  methods: {
    agregar(candidato) {
      this.lista.push(candidato);
    }
  }
};
</script>

<style scoped>
.container {
  display: flex;
  gap: 20px;
}
</style>
