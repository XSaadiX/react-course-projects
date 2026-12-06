import Spinner from './Spinner'
import styles from './CountryList.module.css';
import Message from './Message'
import CountryItem from './CountryItem';
import {useCities} from '../contexts/CitiesContext.jsx';


function CountryList() {
  const {cities,isLoading}=useCities();

    if(isLoading)return <Spinner/>;

    if(!cities.length)return <Message message='Add your first city to the list!'/>

      const countries =cities.reduce((arr,city)=>{
        if(!arr.map(el=>el.country).includes(city.country)){
          return [...arr,{country: city.country, emoji: city.emoji , key: city.id}];
        }else return arr;
      },[])

    return (
        <ul className={styles.countryList}>
            {countries.map(country=>(
                <CountryItem key={country.country} Country={country}/>
            ))}
        </ul>
    )
}

export default CountryList;