"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Icon } from "leaflet";
import { Badge } from "@/components/ui/badge";

interface DepositPoint {
  id: number;
  name: string;
  lat: number;
  lng: number;
  address: string;
  types: string[];
  description: string;
}

interface MapComponentProps {
  points: DepositPoint[];
}

const customIcon = new Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [38, 38],
});

export default function MapComponent({ points }: MapComponentProps) {
  const centerLat = points.reduce((sum, p) => sum + p.lat, 0) / points.length;
  const centerLng = points.reduce((sum, p) => sum + p.lng, 0) / points.length;

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Orgánico":
        return "bg-green-500";
      case "Reciclaje":
        return "bg-blue-500";
      case "General":
        return "bg-gray-500";
      default:
        return "bg-gray-400";
    }
  };

  return (
    <MapContainer
      center={[centerLat, centerLng]}
      zoom={14}
      scrollWheelZoom={false}
      style={{
        height: "400px",
        width: "100%",
        borderRadius: "8px",
        minHeight: "300px",
        zIndex: 1,
      }}
      className="sm:h-[500px]! md:h-[600px]! relative z-1"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {points.map((point) => (
        <Marker
          key={point.id}
          position={[point.lat, point.lng]}
          icon={customIcon}
        >
          <Popup>
            <div className="p-2">
              <h3 className="font-bold text-lg mb-1">{point.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{point.address}</p>
              <p className="text-sm mb-2">{point.description}</p>
              <div className="flex flex-wrap gap-1">
                {point.types.map((type) => (
                  <Badge
                    key={type}
                    className={`${getTypeColor(type)} text-white text-xs`}
                  >
                    {type}
                  </Badge>
                ))}
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
