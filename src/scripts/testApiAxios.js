require('dotenv').config();
const axios = require('axios');

const baseURL = `http://localhost:${Number(process.env.PORT || 3000)}`;

async function main() {
  try {
    const health = await axios.get(`${baseURL}/api/health`);
    console.log('GET /api/health =>', health.data);

    const list = await axios.get(`${baseURL}/api/leituras?page=1&limit=5`);
    console.log('GET /api/leituras?page=1&limit=5 =>', list.data);

    const createPayload = {
      station_id: 'EM-TESTE-AXIOS-01',
      timestamp: new Date().toISOString(),
      temperature_c: 26.7,
      humidity_pct: 72.4
    };

    const created = await axios.post(`${baseURL}/api/leituras`, createPayload);
    console.log('POST /api/leituras =>', created.data);

    const createdId = created.data?.data?.id;
    if (createdId) {
      const fetched = await axios.get(`${baseURL}/api/leituras/${createdId}`);
      console.log(`GET /api/leituras/${createdId} =>`, fetched.data);
    } else {
      console.log('Não foi possível capturar o ID retornado pelo POST.');
    }
  } catch (error) {
    if (error.response) {
      console.error('Erro na API:', error.response.status, error.response.data);
    } else {
      console.error('Erro ao executar testes com Axios:', error.message);
    }
    process.exitCode = 1;
  }
}

main();
