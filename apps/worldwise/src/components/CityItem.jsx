
import {Link} from 'react-router-dom'

import styles from './CityItem.module.css'
import {useCities} from '../contexts/CitiesContext.jsx'

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  }).format(new Date(date));

function CityItem({city}) {

    const { currentCity, deleteCity } = useCities();
    const {cityName , emoji ,date,id,position} = city;
    const handleDelete = () => {
        console.log(`Deleting ${cityName}`);
    }

    function handleClick(e){
    e.preventDefault();
    deleteCity(id);
    }    

return (
        <li >
        <Link className={`${styles.cityItem}  ${id===currentCity.id?styles["cityItem--active"]:""}`} key={city.id}  to={`${id}?lat=${position.lat}&lng=${position.lng}`}>
          <span className={styles.emoji}>{emoji}</span>
          <span className={styles.cityName}>{cityName}</span>
          <time className={styles.date}>{formatDate(date)}</time> <button className={styles.deleteBtn} title={`Delete ${cityName} city`} onClick={handleClick}>
          &times;
        </button>
        </Link>
      </li>
    )
}

 export default CityItem;