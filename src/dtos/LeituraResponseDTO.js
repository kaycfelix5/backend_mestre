class LeituraResponseDTO {
  static fromEntity(entity) {
    const plain = typeof entity?.get === 'function' ? entity.get({ plain: true }) : entity;

    if (!plain) {
      return null;
    }

    const timestampValue = plain.timestamp instanceof Date ? plain.timestamp : new Date(plain.timestamp);

    return {
      id: plain.id,
      station_id: plain.station_id,
      timestamp: Number.isNaN(timestampValue.getTime()) ? null : timestampValue.toISOString(),
      temperature_c: Number(plain.temperature_c),
      humidity_pct: Number(plain.humidity_pct)
    };
  }

  static fromEntities(entities) {
    return Array.isArray(entities) ? entities.map((entity) => LeituraResponseDTO.fromEntity(entity)) : [];
  }
}

module.exports = LeituraResponseDTO;
