import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { mockPersonnel } from '../../data/mock';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default leaflet marker icon
import markerIconPng from "leaflet/dist/images/marker-icon.png";
import markerIcon2xPng from "leaflet/dist/images/marker-icon-2x.png";
import markerShadowPng from "leaflet/dist/images/marker-shadow.png";

const customIcon = new Icon({
  iconUrl: markerIconPng,
  iconRetinaUrl: markerIcon2xPng,
  shadowUrl: markerShadowPng,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export const LiveMap = () => {
  // Center roughly on Nigeria
  const center: [number, number] = [9.0820, 8.6753];

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Live Operations Map</h1>
          <p className="text-sm text-gray-500">Real-time tracking of deployed personnel and assets.</p>
        </div>
        <div className="flex space-x-2">
          <div className="flex items-center px-3 py-1 bg-white border border-gray-200 rounded-full text-sm">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            Active
          </div>
          <div className="flex items-center px-3 py-1 bg-white border border-gray-200 rounded-full text-sm">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            Deployed
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden relative z-0">
        <MapContainer center={center} zoom={6} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {mockPersonnel.map((person) => (
            person.location && (
              <Marker 
                key={person.id} 
                position={[person.location.lat, person.location.lng]}
                icon={customIcon}
              >
                <Popup>
                  <div className="p-1">
                    <h3 className="font-bold text-gray-900">{person.firstName} {person.lastName}</h3>
                    <p className="text-xs text-gray-500">{person.rank}</p>
                    <p className="text-xs text-deep-600 font-medium mt-1">{person.component}</p>
                    <div className={`mt-2 inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase
                      ${person.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                      {person.status}
                    </div>
                  </div>
                </Popup>
              </Marker>
            )
          ))}
        </MapContainer>
      </div>
    </div>
  );
};
