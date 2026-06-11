const parseNumber = require('../utils/parseNumber');

class LeituraRequestDTO {
  constructor({ station_id, timestamp, temperature_c, humidity_pct }) {
    this.station_id = station_id;
    this.timestamp = timestamp;
    this.temperature_c = temperature_c;
    this.humidity_pct = humidity_pct;
  }

  static from(input = {}) {
    return new LeituraRequestDTO({
      station_id: typeof input.station_id === 'string' ? input.station_id.trim() : input.station_id,
      timestamp: typeof input.timestamp === 'string' ? input.timestamp.trim() : input.timestamp,
      temperature_c: parseNumber(input.temperature_c),
      humidity_pct: parseNumber(input.humidity_pct)
    });
  }
}

module.exports = LeituraRequestDTO;
