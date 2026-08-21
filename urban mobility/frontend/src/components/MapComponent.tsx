'use client';

import React, { useEffect, useState } from 'react';
import { PotholeItem, FloodZoneItem, RouteResponseData } from '../types';

interface MapProps {
  potholes?: PotholeItem[];
  floodZones?: FloodZoneItem[];
  routeData?: RouteResponseData | null;
  emergencyActive?: boolean;
  emergencyCoords?: { lat: number; lon: number } | null;
  onMapClick?: (lat: number, lon: number) => void;
}

export default function MapComponent({
  potholes = [],
  floodZones = [],
  routeData = null,
  emergencyActive = false,
  emergencyCoords = null,
  onMapClick
}: MapProps) {
  const [isClient, setIsClient] = useState(false);
  const [L, setL] = useState<any>(null);

  useEffect(() => {
    setIsClient(true);
    import('leaflet').then((leafletModule) => {
      setL(leafletModule.default || leafletModule);
    });
  }, []);

  useEffect(() => {
    if (!isClient || !L) return;

    // Remove old map instance if existing
    const container = L.DomUtil.get('smartroad-leaflet-map');
    if (container != null) {
      container._leaflet_id = null;
    }

    // Default center: Bengaluru (12.9716, 77.5946)
    const centerLat = emergencyCoords?.lat || 12.9716;
    const centerLon = emergencyCoords?.lon || 77.5946;

    const map = L.map('smartroad-leaflet-map', {
      center: [centerLat, centerLon],
      zoom: 13,
      zoomControl: false
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Dark Map Tiles (CartoDB Dark Matter)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);

    // Render Pothole Markers
    potholes.forEach((p) => {
      const color = p.severity_index >= 4.0 ? '#F43F5E' : p.severity_index >= 3.0 ? '#F59E0B' : '#3B82F6';
      const potholeIcon = L.divIcon({
        className: 'custom-pothole-pin',
        html: `<div style="background-color: ${color}; width: 14px; height: 14px; borderRadius: 50%; border: 2px solid white; box-shadow: 0 0 12px ${color};"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7]
      });

      L.marker([p.latitude, p.longitude], { icon: potholeIcon })
        .addTo(map)
        .bindPopup(`
          <div style="color: #0f172a; font-family: sans-serif; padding: 4px;">
            <b style="color: #e11d48;">Pothole Alert (Severity ${p.severity_index}/5)</b><br/>
            <span>Depth: ${p.depth_cm} cm | Source: ${p.detection_source}</span><br/>
            <small style="color: #64748b;">Status: ${p.status.toUpperCase()}</small>
          </div>
        `);
    });

    // Render Flood Risk Polygons / Circles
    floodZones.forEach((fz) => {
      const floodColor = fz.risk_category === 'critical' ? '#EF4444' : fz.risk_category === 'high' ? '#F97316' : '#EAB308';
      L.circle([fz.center_lat, fz.center_lon], {
        color: floodColor,
        fillColor: floodColor,
        fillOpacity: 0.35,
        radius: fz.radius_meters
      })
        .addTo(map)
        .bindPopup(`
          <div style="color: #0f172a; font-family: sans-serif;">
            <b style="color: ${floodColor};">${fz.zone_name}</b><br/>
            <span>Flood Risk: <b>${fz.risk_category.toUpperCase()}</b></span><br/>
            <span>Water Level: ${fz.water_level_cm} cm | Rainfall: ${fz.rainfall_mm_hr} mm/h</span>
          </div>
        `);
    });

    // Render Optimized Route Polyline if present
    if (routeData && routeData.waypoints && routeData.waypoints.length > 1) {
      const routeCoords = routeData.waypoints.map(w => [w.lat, w.lon]);
      const lineColor = routeData.mode === 'emergency' ? '#F43F5E' : routeData.mode === 'smoothest' ? '#10B981' : routeData.mode === 'eco' ? '#06B6D4' : '#6366F1';
      
      const polyline = L.polyline(routeCoords, {
        color: lineColor,
        weight: 6,
        opacity: 0.95,
        dashArray: routeData.mode === 'emergency' ? '10, 10' : undefined
      }).addTo(map);

      map.fitBounds(polyline.getBounds(), { padding: [40, 40] });
    }

    // Render Emergency Ambulance Marker if active
    if (emergencyActive && emergencyCoords) {
      const ambIcon = L.divIcon({
        className: 'emergency-amb-pin',
        html: `
          <div style="position: relative;">
            <div style="position: absolute; width: 36px; height: 36px; top:-18px; left:-18px; background: rgba(244, 63, 94, 0.4); borderRadius: 50%; animation: ping 1.5s infinite;"></div>
            <div style="background: #F43F5E; color: white; padding: 4px 8px; borderRadius: 8px; font-weight: bold; font-size: 10px; border: 2px solid white; box-shadow: 0 0 16px #F43F5E;">
              🚑 AMB-KA01-108
            </div>
          </div>
        `,
        iconSize: [80, 30],
        iconAnchor: [40, 15]
      });

      L.marker([emergencyCoords.lat, emergencyCoords.lon], { icon: ambIcon })
        .addTo(map)
        .bindPopup('<b>Emergency Green Corridor Vehicle Active</b>');
    }

    // Handle Map Click
    map.on('click', (e: any) => {
      if (onMapClick) {
        onMapClick(e.latlng.lat, e.latlng.lng);
      }
    });

    return () => {
      map.remove();
    };
  }, [isClient, L, potholes, floodZones, routeData, emergencyActive, emergencyCoords]);

  if (!isClient) {
    return (
      <div className="w-full h-full bg-slate-950 flex items-center justify-center text-gray-500 font-mono text-xs">
        Initializing SmartRoad GIS Engine...
      </div>
    );
  }

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
      <div id="smartroad-leaflet-map" className="w-full h-full"></div>
    </div>
  );
}
