<template>
  <div class="tabla">
    <h2>Lista de Candidatos</h2>

    <table v-if="candidatos.length > 0">
      <thead>
        <tr>

          <th>Título</th>
          <th>Nombre</th>
          <th>Apellido</th>
          <th>Email</th>
          <th>Teléfono</th>

        </tr>
      </thead>

      <tbody>

        <tr v-for="(candidato, index) in candidatos" :key="index">
          <td>{{ candidato.titulo }}</td>
          <td>{{ candidato.nombre }}</td>
          <td>{{ candidato.apellido }}</td>
          <td>{{ candidato.email }}</td>
          <td>{{ candidato.telefono }}</td>

        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  props: {
    candidatos: {
      type: Array,
      required: true
    }
  }
};
</script>

<style scoped>

.tabla {
  padding: 20px;
  border: 1px solid #ccc;
  width: 500px;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}

th,
td {
  border: 1px solid #ccc;
  padding: 8px;
  text-align: left;
}

th {
  background-color: #f2f2f2;
}
</style>