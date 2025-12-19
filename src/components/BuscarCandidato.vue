<template>
  <div>
    <h2>Buscar Candidato</h2>

    <div class="formulario">
      <img v-if="candidato.foto" :src="candidato.foto" />

      <input v-model="candidato.titulo" placeholder="Título" />
      <input v-model="candidato.nombre" placeholder="Nombre" />
      <input v-model="candidato.apellido" placeholder="Apellido" />
      <input v-model="candidato.email" placeholder="Email" />
      <input v-model="candidato.telefono" placeholder="Teléfono" />

      <button @click="buscar">Buscar Candidato</button>
      <button @click="agregar">Agregar Candidato</button>
      
    </div>
  </div>
</template>

<script>
import { obtenerCandidato } from "../services/apiService";

export default {
  props: {
    agregarCandidato: {
      type: Function,
      required: true,
    }
  },
  data() {
    return {
      candidato: {
        foto: "",
        titulo: "",
        nombre: "",
        apellido: "",
        email: "",
        telefono: ""
      }
    };
  },
  methods: {
    async buscar() {
      const data = await obtenerCandidato();
      const user = data.results[0];

      this.candidato.foto = user.picture.large;
      this.candidato.titulo = user.name.title;
      this.candidato.nombre = user.name.first;
      this.candidato.apellido = user.name.last;
      this.candidato.email = user.email;
      this.candidato.telefono = user.phone;
    },
    agregar() {
      this.agregarCandidato({ ...this.candidato });
    }
  }
};
</script>

<style>
.formulario {
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 20px;
  width: 300px;
}
input {
  display: block;
  margin-bottom: 10px;
  width: 300px;
}
img { 
  width: 100px;
  margin-bottom: 10px;

}
button {
  margin-right: 5px;
}
</style>
