
import { useState,useEffect } from 'react'
import {useSearchParams, useNavigate } from 'react-router-dom'

import { MapContainer,TileLayer,useMap,Marker,Popup,useMapEvents } from 'react-leaflet'

import { useCities } from '../contexts/CitiesContext'
import { useGeolocation } from '../hooks/useGeoLocation.jsx'
import useUrlPosition from '../hooks/useUrlPosition.jsx'

import Button from './Button.jsx'
import styles from './Map.module.css'

function Map(){
const navigate=useNavigate()
const {cities}=useCities()

const [mapPosition, setMapPosition]= useState([40, 0])

const [searchParams] = useSearchParams();
const { isLoading: isLoadingPosition, position:geoLocationPosition,getPosition } = useGeolocation();

const [mapLat, mapLng] = useUrlPosition()



useEffect(function(){
  if(mapLat && mapLng) setMapPosition([mapLat, mapLng])}, [mapLat, mapLng])

    useEffect(function(){
      if(geoLocationPosition){
        setMapPosition([geoLocationPosition.lat, geoLocationPosition.lng])
      }
    }, [geoLocationPosition])

    return (
      <div className={styles.mapContainer}>
{   !geoLocationPosition &&( <Button type='position' onClick={getPosition}>{isLoadingPosition ? "Loading..." : "Use My Location"}</Button>)
}  <MapContainer className={styles.mapContainer} center={mapPosition} zoom={8} scrollWheelZoom={true}>
    <TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
    />
   {cities.map((city) => (
     <Marker position={[city.position.lat, city.position.lng]} key={city.id}>
      <Popup>
      <span>  {city.emoji}</span>  <span>  {city.cityName}</span>
        </Popup>
    </Marker>
  ))}
    <ChangeCenter position={mapPosition} />
    <DetectClick />
  </MapContainer></div>
    )
}

function ChangeCenter({position}){
 const map=useMap()
  map.setView(position)
  return null
}

function DetectClick(){
  const navigate = useNavigate();
  useMapEvents({
    click: (e) => {
      if (e && e.latlng) {
        navigate(`form?lat=${e.latlng.lat}&lng=${e.latlng.lng}`);
      }
    }
  });
  return null;
}


export default Map;