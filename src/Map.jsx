import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import geoData from './Russia_regions2.geo.json';

const RussiaMap = () => {
  const svgRef = useRef();
  const gRef = useRef();
  const tooltipRef = useRef();
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => setDimensions({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!geoData) return;

    const { width, height } = dimensions;
    const svg = d3.select(svgRef.current);
    const g = d3.select(gRef.current);

    g.selectAll("*").remove(); // Очистка
    

    const projection = d3.geoIdentity()
      .reflectY(true) 
    //   .fitExtent([[50, 50], [width - 50, height - 50]], geoData)
      .fitSize([width /2 - 800, height/2+1500], geoData)
      .scale(10)

    const pathGenerator = d3.geoPath().projection(projection);
    


    g.selectAll("path")
      .data(geoData.features)
      .enter()
      .append("path")
      .attr("d", pathGenerator)
      .attr("fill", "#eceff1")
      .attr("stroke", "#607d8b")
      .style("cursor", "pointer")
      .style("transition", "fill 0.2s")
      .on("mouseover", (event, d) => {
        d3.select(event.currentTarget).attr("fill", "#90caf9");
        d3.select(tooltipRef.current)
          .style("opacity", 1)
          .html(`<strong>${d.properties.region}</strong>`);
      })
      .on("mousemove", (event) => {
        d3.select(tooltipRef.current)
          .style("left", (event.pageX + 15) + "px")
          .style("top", (event.pageY - 15) + "px");
      })
      .on("mouseleave", (event) => {
        d3.select(event.currentTarget).attr("fill", "#eceff1");
        d3.select(tooltipRef.current).style("opacity", 0);
      });

    const zoom = d3.zoom()
      .scaleExtent([1, 8])
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
      });

    svg.call(zoom);

  }, [dimensions, geoData]);

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#f5f7f9', overflow: 'hidden' }}>
      <svg ref={svgRef} width={dimensions.width} height={dimensions.height}>
        <g ref={gRef} />
      </svg>
      
      <div ref={tooltipRef} style={{
        position: 'fixed',
        pointerEvents: 'none',
        opacity: 0,
        background: 'white',
        padding: '8px 12px',
        borderRadius: '4px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        border: '1px solid #cfd8dc',
        zIndex: 1000
      }} />
    </div>
  );
};

export default RussiaMap;