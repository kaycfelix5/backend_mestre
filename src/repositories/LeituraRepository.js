const { Op } = require('sequelize');
const Leitura = require('../models/Leitura');

class LeituraRepository {
  async create(data) {
    return Leitura.create(data);
  }

  async bulkCreate(dataList) {
    return Leitura.bulkCreate(dataList, { returning: true });
  }

  async findAndCountAll({ where, limit, offset, order }) {
    return Leitura.findAndCountAll({
      where,
      limit,
      offset,
      order
    });
  }

  async findById(id) {
    return Leitura.findByPk(id);
  }

  async updateById(id, data) {
    const leitura = await Leitura.findByPk(id);

    if (!leitura) {
      return null;
    }

    await leitura.update(data);
    return leitura;
  }

  async deleteById(id) {
    return Leitura.destroy({ where: { id } });
  }

  async deleteAll() {
    return Leitura.destroy({
      where: {},
      truncate: true,
      restartIdentity: true
    });
  }

  get Op() {
    return Op;
  }
}

module.exports = LeituraRepository;
