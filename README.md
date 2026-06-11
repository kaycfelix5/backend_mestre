# backend-base-em

API RESTful em **Node.js + Express + PostgreSQL + Sequelize**, organizada em **n-camadas**, para gerenciamento de **leituras ambientais**.

## 1. O que este projeto faz

Esta API expõe operações de cadastro, consulta, atualização, exclusão, paginação, filtros por estação e por período, além de scripts para:

- importar dados de um CSV;
- limpar a tabela;
- testar a API com Axios;
- criar automaticamente o banco de dados `db_em` caso ele ainda não exista.

A tabela utilizada é `public.leituras`, com os campos:

- `id`
- `station_id`
- `timestamp`
- `temperature_c`
- `humidity_pct`

---

## 2. O que é uma API RESTful

Uma API RESTful é uma interface baseada em HTTP que organiza recursos por URLs e usa métodos padrão como:

- `GET` para consultar;
- `POST` para criar;
- `PUT` para atualizar;
- `DELETE` para remover.

Neste projeto, o recurso principal é **leituras**.

---

## 3. O que é arquitetura em n-camadas

Arquitetura em n-camadas separa responsabilidades em partes bem definidas. Isso melhora:

- organização;
- manutenção;
- testabilidade;
- reuso;
- clareza do código.

Aqui usamos:

- `Routes`
- `Controller`
- `Service`
- `DTO`
- `Repository`
- `Model`
- `Config`
- `Middlewares`
- `Scripts`

---

## 4. Raio-x da estrutura de pastas

```text
backend-base-em/
├── data/
│   └── em.csv
├── scripts/
│   ├── linux/
│   │   ├── install.sh
│   │   ├── start.sh
│   │   ├── dev.sh
│   │   ├── import_csv.sh
│   │   ├── import_csv_limpo.sh
│   │   ├── reset_leituras.sh
│   │   └── test_api_axios.sh
│   └── windows/
│       ├── install.bat
│       ├── start.bat
│       ├── dev.bat
│       ├── import_csv.bat
│       ├── import_csv_limpo.bat
│       ├── reset_leituras.bat
│       └── test_api_axios.bat
├── sql/
│   ├── 01_criar_banco.sql
│   └── 02_criar_tabela.sql
├── src/
│   ├── app.js
│   ├── server.js
│   ├── config/
│   │   ├── database.js
│   │   └── ensureDatabase.js
│   ├── controllers/
│   │   └── LeituraController.js
│   ├── dtos/
│   │   ├── LeituraRequestDTO.js
│   │   └── LeituraResponseDTO.js
│   ├── middlewares/
│   │   ├── errorHandler.js
│   │   └── notFoundHandler.js
│   ├── models/
│   │   └── Leitura.js
│   ├── repositories/
│   │   └── LeituraRepository.js
│   ├── routes/
│   │   ├── index.js
│   │   └── leituraRoutes.js
│   ├── scripts/
│   │   ├── importCsv.js
│   │   ├── resetLeituras.js
│   │   └── testApiAxios.js
│   ├── services/
│   │   └── LeituraService.js
│   └── utils/
│       ├── ApiError.js
│       └── parseNumber.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── requests.http
```

---

## 5. Comunicação entre as camadas

Fluxo de entrada:

**Cliente HTTP → Routes → Controller → Service → DTO → Repository → Model → PostgreSQL**

Fluxo de saída:

**PostgreSQL → Model → Repository → Service → DTO de resposta → Controller → Cliente HTTP**

### Responsabilidade de cada camada

**Routes**  
Definem os caminhos HTTP e encaminham para o controller.

**Controller**  
Recebe `req`, `res`, `next`, chama o service e devolve a resposta HTTP.

**Service**  
Aplica validações de negócio, paginação, filtros e chama o repository.

**DTO**  
Normaliza entrada e controla o formato de saída.

**Repository**  
Acessa o banco via Sequelize.

**Model**  
Representa a tabela `public.leituras`.

**Config**  
Garante a criação do banco `db_em` e configura a conexão.

**Middlewares**  
Tratam erros centralmente e lidam com rotas inexistentes.

---

## 6. Requisitos para rodar o projeto

- Node.js instalado
- PostgreSQL instalado e em execução
- Acesso ao usuário configurado no arquivo `.env`
- Permissão para criar o banco `db_em` caso ele não exista

---

## 7. Como instalar o Node.js

1. Acesse o site oficial do Node.js.
2. Baixe a versão LTS.
3. Instale normalmente.
4. Verifique com:

```bash
node -v
npm -v
```

---

## 8. Como preparar o PostgreSQL

1. Instale o PostgreSQL.
2. Garanta que o serviço esteja ativo.
3. Crie ou utilize um usuário com permissão para criar banco de dados.
4. Confirme a porta padrão `5432` ou ajuste no `.env`.

---

## 9. Como criar o arquivo .env a partir do .env.example

1. Copie `.env.example`.
2. Renomeie a cópia para `.env`.
3. Ajuste usuário, senha, host e porta se necessário.

Exemplo:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=db_em
DB_MAINTENANCE_NAME=postgres
DB_USER=postgres
DB_PASSWORD=postgres
NODE_ENV=development
```

---

## 10. Como instalar dependências

Na raiz do projeto:

```bash
npm install
```

Ou use os scripts do sistema operacional:

- Windows: `scripts/windows/install.bat`
- Linux: `scripts/linux/install.sh`

---

## 11. Como iniciar a API

```bash
npm start
```

Modo desenvolvimento:

```bash
npm run dev
```

A API verifica automaticamente se o banco `db_em` existe. Se não existir, ele é criado antes do servidor iniciar.

---

## 12. Como importar o CSV

```bash
npm run import:csv
```

Para limpar a tabela antes e importar novamente:

```bash
npm run import:csv:clear
```

---

## 13. Como limpar a tabela

```bash
npm run reset:leituras
```

Esse script remove todos os registros e reinicia o contador do `id`.

---

## 14. Como testar no navegador

Abra:

- `http://localhost:3000/`
- `http://localhost:3000/api`
- `http://localhost:3000/api/health`

---

## 15. Como testar usando requests.http

Abra o arquivo `requests.http` em uma extensão como REST Client ou em ferramentas similares e execute as requisições.

---

## 16. Como testar usando Postman ou Insomnia

Crie requisições para:

- `GET /`
- `GET /api`
- `GET /api/health`
- `GET /api/leituras`
- `GET /api/leituras/:id`
- `POST /api/leituras`
- `PUT /api/leituras/:id`
- `DELETE /api/leituras/:id`
- `DELETE /api/leituras`

---

## 17. Como testar com Axios

Execute:

```bash
npm run test:api
```

Esse script chama a saúde da API, lista leituras, cria uma leitura de teste e busca o registro criado por ID.

---

## 18. Explicação das rotas

### `GET /`
Retorna mensagem de execução da API, descrição do projeto, banco e principais rotas.

### `GET /api`
Retorna um resumo das rotas disponíveis.

### `GET /api/health`
Retorna status `ok`.

### `GET /api/leituras`
Lista leituras com paginação e filtros opcionais:

- `page`
- `limit`
- `station_id`
- `data_inicio`
- `data_fim`

### `GET /api/leituras/:id`
Busca uma leitura específica por ID.

### `POST /api/leituras`
Cria uma leitura.

### `PUT /api/leituras/:id`
Atualiza uma leitura existente.

### `DELETE /api/leituras/:id`
Exclui uma leitura específica.

### `DELETE /api/leituras`
Exclui todas as leituras.

---

## 19. Explicação dos scripts npm

- `npm start` → `node src/server.js`
- `npm run dev` → `nodemon src/server.js`
- `npm run import:csv` → importa o CSV
- `npm run import:csv:clear` → limpa e importa novamente
- `npm run reset:leituras` → limpa a tabela
- `npm run test:api` → testa a API com Axios

---

## 20. Comandos úteis para Windows

```bat
scripts\windows\install.bat
scripts\windows\start.bat
scripts\windows\dev.bat
scripts\windows\import_csv.bat
scripts\windows\import_csv_limpo.bat
scripts\windows\reset_leituras.bat
scripts\windows\test_api_axios.bat
```

---

## 21. Comandos úteis para Linux

```bash
bash scripts/linux/install.sh
bash scripts/linux/start.sh
bash scripts/linux/dev.sh
bash scripts/linux/import_csv.sh
bash scripts/linux/import_csv_limpo.sh
bash scripts/linux/reset_leituras.sh
bash scripts/linux/test_api_axios.sh
```

---

## 22. Exemplos de SELECT no PostgreSQL

```sql
SELECT * FROM public.leituras ORDER BY id ASC;
SELECT * FROM public.leituras WHERE station_id = 'EM-ARACATUBA-01';
SELECT * FROM public.leituras ORDER BY "timestamp" DESC LIMIT 10;
SELECT COUNT(*) FROM public.leituras;
```

---

## 23. Exemplos de conexão com Power BI

No Power BI Desktop:

1. Clique em **Obter Dados**.
2. Escolha **PostgreSQL**.
3. Informe servidor, porta e banco.
4. Use `db_em`.
5. Selecione a tabela `public.leituras`.

Exemplo de consulta para camada analítica:

```sql
SELECT
  id,
  station_id,
  "timestamp",
  temperature_c,
  humidity_pct
FROM public.leituras;
```

---

## 24. Orientações para criação de gráficos por faixa de temperatura e umidade

Sugestão de faixas:

### Temperatura
- Menor que 20°C
- Entre 20°C e 25°C
- Entre 25°C e 30°C
- Maior que 30°C

### Umidade
- Menor que 40%
- Entre 40% e 60%
- Entre 60% e 80%
- Maior que 80%

Você pode criar medidas no Power BI ou agrupar os dados com SQL.

Exemplo:

```sql
SELECT
  CASE
    WHEN temperature_c < 20 THEN 'Abaixo de 20'
    WHEN temperature_c < 25 THEN '20 a 24,9'
    WHEN temperature_c < 30 THEN '25 a 29,9'
    ELSE '30 ou mais'
  END AS faixa_temperatura,
  COUNT(*) AS total
FROM public.leituras
GROUP BY 1
ORDER BY 1;
```

---

## 25. Erros comuns e soluções

### Erro de conexão com o PostgreSQL
Verifique:

- usuário;
- senha;
- host;
- porta;
- serviço do PostgreSQL ativo.

### Banco não é criado automaticamente
Confirme se o usuário tem permissão para criar bancos.

### CSV não importa
Confira se o arquivo `data/em.csv` existe e se o cabeçalho está correto.

### Erro de data inválida
Use formatos válidos como:

```json
"2026-06-01T08:00:00-03:00"
```

---

## 26. Sugestões de melhorias futuras

- paginação avançada por período;
- autenticação JWT;
- logs estruturados;
- testes automatizados com Jest;
- Swagger/OpenAPI;
- Docker;
- filtros analíticos adicionais;
- relatórios agregados por estação.

---

## 27. Checklist de funcionamento

- Banco `db_em` criado automaticamente
- `sequelize.sync()` usado na inicialização
- CRUD completo
- importação de CSV
- limpeza de dados
- tratamento centralizado de erros
- rota inexistente tratada
- scripts Windows e Linux prontos
- suporte a CommonJS
- suporte a PostgreSQL
- suporte a Sequelize
- suporte a Axios no teste

