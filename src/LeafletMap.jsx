import { MapContainer, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './LeafletMap.css'
import L from 'leaflet';
import regionData from './Russia_regions2.geo.json';
import citiesData from './cities.json';

const LeafletMap = () => {

  const defaultStyle = {
    fillColor: "#eceff1ad",
    weight: 2,
    color: "white",
    fillOpacity: 0.5
  };

  const hoverStyle = {
    fillColor: "#607d8b",
    fillOpacity: 0.8,
    weight: 3
  };

  const onEachFeature = (feature, layer) => {
    const regionName = feature.properties.region || "Неизвестный регион";
    
    layer.bindTooltip(regionName, {
      sticky: false,
      direction: 'auto',
      permanent: false,
      interactive: false,
      className: 'leaflet-tooltip-own',
    });

    layer.on({
      mouseover: (e) => {
      e.target.openTooltip();
      e.target.setStyle(hoverStyle);
      },
      mouseout: (e) => {
        e.target.closeTooltip();
        e.target.setStyle(defaultStyle);
      },
      click: (e) => {
        L.DomEvent.stopPropagation(e);
      }
    });
  };

  const getRadius = (population) => {
    return Math.sqrt(population) / 200;
  };

  return (
    <div style={{ height: '80vh', width: '100%' }}>
      <MapContainer 
        center={[66.15, 120.25]}
        zoom={4}
        style={{ height: '100%', width: '100%' }}
        attributionControl={false}
        doubleClickZoom={false}
      >
        {/* Отрисовка регионов */}
        <GeoJSON 
          data={regionData} 
          coordsToLatLng={(coords) => {
            const [lon, lat] = coords;
            const adjustedLon = lon < 0 ? lon + 360 : lon; 
            return L.latLng(lat, adjustedLon);
          }}
          style={defaultStyle} 
          onEachFeature={onEachFeature}
        />
        {/* Отрисовка городов */}
        <GeoJSON 
          data={citiesData}
          pointToLayer={(feature, latlng) => {
            const pop = feature.properties.population;
            
            return L.circleMarker(latlng, {
              radius: getRadius(pop), 
              fillColor: "#ff7800",
              color: "#fff",
              weight: 1,
              fillOpacity: 0.7,
              bubblingMouseEvents: false
            });
          }}
          onEachFeature={(feature, layer) => {
            layer.bindTooltip(
              `<b>${feature.properties.name}</b><br>Население: ${feature.properties.population.toLocaleString()}`, 
              { sticky: false, direction: 'auto', interactive: false }
            );
          }}
        />
      </MapContainer>
    </div>
  );
};

export default LeafletMap;