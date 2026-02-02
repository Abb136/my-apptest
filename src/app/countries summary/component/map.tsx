'use client'
import React from 'react';
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';
import { Countries, Name } from '@/app/types';

const containerStyle = {
  width: '100%',
  height: '400px',
};

const center = {
  lat: 0,
  lng: 0,
};


export default function MyMap({ countries,Name }: { countries: Countries, Name:Name}) {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: 'AIzaSyA5fd4si-YA6UZzGYANDAguRsR1bKF_nDU',
  });

  if (!isLoaded) return <div>Loading map...</div>;
  return (
    <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={2}>
      {countries.map((country, index) => (
        <Marker
          key={index}
          position={{ lat: country.latlng[0], lng: country.latlng[1] }}
          title={country.name.common}
        />
      ))}
    </GoogleMap>
  );
}