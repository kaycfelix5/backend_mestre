const ApiError = require('../utils/ApiError');
const LeituraRequestDTO = require('../dtos/LeituraRequestDTO');
const LeituraResponseDTO = require('../dtos/LeituraResponseDTO');

function isValidDate(value) {
  const date = value instanceof Date ? value : new Date(value);
  return !Number.isNaN(date.getTime());
}

function normalizeDateBoundary(value, boundary) {
  if (!value) {
    return null;
  }

  const raw = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    return boundary === 'end'
      ? new Date(`${raw}T23:59:59.999Z`)
      : new Date(`${raw}T00:00:00.000Z`);
  }

  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

class LeituraService {
  constructor(repository) {
    this.repository = repository;
  }

  validateId(id) {
    const numericId = Number(id);

    if (!Number.isInteger(numericId) || numericId <= 0) {
      throw new ApiError(400, 'ID inválido.');
    }

    return numericId;
  }

  validateAndNormalizeInput(input) {
    const dto = input instanceof LeituraRequestDTO ? input : LeituraRequestDTO.from(input);
    const errors = [];

    if (!dto.station_id || String(dto.station_id).trim() === '') {
      errors.push('station_id é obrigatório.');
    }

    if (!dto.timestamp || String(dto.timestamp).trim() === '') {
      errors.push('timestamp é obrigatório.');
    } else if (!isValidDate(dto.timestamp)) {
      errors.push('timestamp deve ser uma data válida.');
    }

    if (!Number.isFinite(dto.temperature_c)) {
      errors.push('temperature_c é obrigatório e deve ser numérico.');
    }

    if (!Number.isFinite(dto.humidity_pct)) {
      errors.push('humidity_pct é obrigatório e deve ser numérico.');
    } else if (dto.humidity_pct < 0 || dto.humidity_pct > 100) {
      errors.push('humidity_pct deve estar entre 0 e 100.');
    }

    if (errors.length > 0) {
      throw new ApiError(400, errors[0]);
    }

    return {
      station_id: String(dto.station_id).trim(),
      timestamp: new Date(dto.timestamp),
      temperature_c: Number(dto.temperature_c),
      humidity_pct: Number(dto.humidity_pct)
    };
  }

  async listar(query = {}) {
    const page = Math.max(Number.parseInt(query.page, 10) || 1, 1);
    const limit = Math.max(Number.parseInt(query.limit, 10) || 20, 1);
    const offset = (page - 1) * limit;

    const where = {};

    if (query.station_id) {
      where.station_id = String(query.station_id).trim();
    }

    const dataInicio = normalizeDateBoundary(query.data_inicio, 'start');
    const dataFim = normalizeDateBoundary(query.data_fim, 'end');

    if (query.data_inicio && !dataInicio) {
      throw new ApiError(400, 'data_inicio deve ser uma data válida.');
    }

    if (query.data_fim && !dataFim) {
      throw new ApiError(400, 'data_fim deve ser uma data válida.');
    }

    if (dataInicio && dataFim) {
      where.timestamp = {
        [this.repository.Op.between]: [dataInicio, dataFim]
      };
    } else if (dataInicio) {
      where.timestamp = {
        [this.repository.Op.gte]: dataInicio
      };
    } else if (dataFim) {
      where.timestamp = {
        [this.repository.Op.lte]: dataFim
      };
    }

    const resultado = await this.repository.findAndCountAll({
      where,
      limit,
      offset,
      order: [['timestamp', 'DESC'], ['id', 'DESC']]
    });

    return {
      data: LeituraResponseDTO.fromEntities(resultado.rows),
      meta: {
        total: resultado.count,
        page,
        limit,
        totalPages: Math.ceil(resultado.count / limit)
      }
    };
  }

  async buscarPorId(id) {
    const leituraId = this.validateId(id);
    const leitura = await this.repository.findById(leituraId);

    if (!leitura) {
      throw new ApiError(404, 'Leitura não encontrada.');
    }

    return LeituraResponseDTO.fromEntity(leitura);
  }

  async criar(payload) {
    const data = this.validateAndNormalizeInput(payload);
    const leitura = await this.repository.create(data);
    return LeituraResponseDTO.fromEntity(leitura);
  }

  async atualizar(id, payload) {
    const leituraId = this.validateId(id);
    const data = this.validateAndNormalizeInput(payload);
    const leitura = await this.repository.updateById(leituraId, data);

    if (!leitura) {
      throw new ApiError(404, 'Leitura não encontrada.');
    }

    return LeituraResponseDTO.fromEntity(leitura);
  }

  async excluir(id) {
    const leituraId = this.validateId(id);
    const leitura = await this.repository.findById(leituraId);

    if (!leitura) {
      throw new ApiError(404, 'Leitura não encontrada.');
    }

    await this.repository.deleteById(leituraId);
    return { id: leituraId };
  }

  async excluirTodas() {
    const totalRemovido = await this.repository.deleteAll();
    return { deleted: totalRemovido };
  }

  async importarEmLote(registros, clearBefore = false) {
    if (!Array.isArray(registros) || registros.length === 0) {
      throw new ApiError(400, 'Nenhum registro encontrado no CSV.');
    }

    const dados = registros.map((registro) => this.validateAndNormalizeInput(registro));

    if (clearBefore) {
      await this.repository.deleteAll();
    }

    const inseridos = await this.repository.bulkCreate(dados);
    return {
      imported: inseridos.length
    };
  }
}

module.exports = LeituraService;
