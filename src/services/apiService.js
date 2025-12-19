import axios from 'axios';

const ConsumirAPI = async () => {
    const respuesta = await axios.get("https://randomuser.me/api/");
    return respuesta.data;
};

export async function obtenerCandidato(){
    return await ConsumirAPI();

} 