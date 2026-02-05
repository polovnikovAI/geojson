export const topCities = [
    { name: 'Москва', coords: [37.6173, 55.7558] },
    { name: 'Санкт-Петербург', coords: [30.3351, 59.9343] },
    { name: 'Новосибирск', coords: [82.9346, 55.0084] },
    { name: 'Екатеринбург', coords: [60.6122, 56.8389] },
    { name: 'Казань', coords: [49.1064, 55.7887] },
]

export function lonLatToMercator(lon, lat) {
    const R = 6378137
    const x = (R * lon * Math.PI) / 180
    const y = R * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))
    return [x, y]
}
