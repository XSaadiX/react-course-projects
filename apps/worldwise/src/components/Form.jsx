// "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=0&longitude=0"

import { useState, useEffect } from "react";
import {useNavigate} from 'react-router-dom'
import { useCities } from "../contexts/CitiesContext.jsx";

import useUrlPosition from "../hooks/useUrlPosition.jsx";
import Button from './Button'
import BackButton from './BackButton'
import styles from "./Form.module.css";
import Message from './Message.jsx'
import Spinner from './Spinner.jsx'

import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css";


export function convertToEmoji(countryCode) {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt());
  return String.fromCodePoint(...codePoints);
}

const BASE_URL = "https://api.bigdatacloud.net/data/reverse-geocode-client";

function Form() {
  const navigate = useNavigate();
  const [mapLat, mapLng] = useUrlPosition()
  const {createCity,isLoading}=useCities();
  const [cityName, setCityName] = useState("");
  const [isLoadingGeocoding,setIsLoadingGeocoding]=useState(false);
  const [country, setCountry] = useState("");
  const [date, setDate] = useState(new Date());
  const [notes, setNotes] = useState("");

  const [emoji, setEmoji] = useState("");
  const [geoCodingError, setGeocodingError] = useState("");

  useEffect(function(){
    if(!mapLat || !mapLng) return;

    async function fetchCityData(){
      try{
        setIsLoadingGeocoding(true);
        setGeocodingError("");
        const res =await fetch( `${BASE_URL}?latitude=${mapLat}&longitude=${mapLng}` );
        const data=await res.json();
        if(!data.countryCode) throw new Error ("Could not get country data for this location, Click somewhere else on the map")
        data?.city && setCityName(data.city || data.locality || "");
        setCountry(data.countryName || "");
        setEmoji(convertToEmoji(data.countryCode));
      }catch(err){
        console.error(err)
        setGeocodingError(err.message)
      }finally{
        setIsLoadingGeocoding(false);
      }
    }
    fetchCityData();
  },[mapLat , mapLng]);

  async function handleSubmit(e) {
    e.preventDefault();

    if(!cityName || !date) return alert("City name & date is required");

    const newCity={
      cityName,
      country,
      emoji,
      date: date.toISOString(),
      notes,
      position: { lat: mapLat, lng: mapLng }
    }

    await createCity(newCity);
    navigate('/app/cities');
  }

  if(isLoadingGeocoding) return <Spinner/>

  if(!mapLat || !mapLng) return <Message message="Start by clicking somewhere on the map"/>
  
  if(geoCodingError) return <Message message={geoCodingError} />



  return (
    <form className={`${styles.form} ${isLoading ? styles.loading : ""}`} onSubmit={handleSubmit}>
      <div className={styles.row}>
        <label htmlFor="cityName">City name</label>

        
        <input
          id="cityName"
          onChange={(e) => setCityName(e.target.value)}
          value={cityName}
        />
        <span className={styles.flag}>{emoji}</span>
      </div>

        <label htmlFor="date">Date</label>

        <DatePicker id="date" onChange={(date)=>setDate(date)} selected={date} dateFormat="dd/MM/yyy"/>

 

      <div className={styles.row}>
        <label htmlFor="notes">Notes about your trip to {cityName}</label>
        <textarea
          id="notes"
          onChange={(e) => setNotes(e.target.value)}
          value={notes}
        />
      </div>

      <div className={styles.buttons}>
        <Button type='primary'> Add</Button>
        <BackButton />

      </div>
    </form>
  );
}

export default Form;
