import { createContext ,useState, useEffect , useContext, useReducer,useCallback} from "react";


  import * as api from '../services/localApi';

const  CitiesContext=createContext();

const initialState={
  cities:[],
  isLoading:false,
  currentCity:{},
  error:''
}

function reducer(state,action){
  switch(action.type){

    case 'loading':
    return {
      ...state, isLoading:true
    };

    case 'cities/loaded':
    return {
      ...state,isLoading:false, 
      cities: action.payload
    };

    case 'city/loaded':
      return{
        ...state, isLoading:false, 
        currentCity:action.payload
      }

    case "city/created":{
      return{
        ...state, isLoading:false, 
        cities:[...state.cities,action.payload],
        currentCity:action.payload
      }
    }

    case "cities/deleted":
      return{
        ...state, isLoading:false, 
        cities:state.cities.filter((city)=>city.id!==action.payload)
      }

    case 'rejected':{
      return{
        ...state, isLoading:false, error:action.payload
      }
    }

    default :
    throw new Error (`Unknown action type: ${action.type}`);
  }
}


function CitiesProvider({children}){
  const [{cities, isLoading, currentCity,error},
     dispatch]=useReducer(reducer, initialState);

useEffect(() =>{
  async function fetchCities(){
    dispatch({type:'loading'});
    try {
      const data = await api.getCities();
      dispatch({
        type:'cities/loaded',
        payload:data})

    } catch (error) {
      dispatch({
        type:'rejected',
        payload:'There was an error loading data...'
      })
    } 
  }
  fetchCities();
}, []);

const getCity = useCallback(async function getCity(id){

    if(id==currentCity.id) return;

    dispatch({type:'loading'});
    try{
      const data= await api.getCity(id);
      dispatch({
        type:'city/loaded',
        payload: data
      })
    }catch(error){
       dispatch({
        type:'rejected',
        payload:'There was an error loading the city...'
      })
    }
},[currentCity.id]);

async function createCity(newCity){
    dispatch({type:'loading'});
    try{
      
      const data= await api.createCity(newCity);

        dispatch({type:'city/created',payload:data});
       } catch (error){
      dispatch({
         type:'rejected',
        payload:'There was an error creating city...'
      })
    }
}

async function deleteCity(id){
    dispatch({type:'loading'});
    try{
     await api.deleteCity(id);
    
      dispatch({
        type:'city/deleted',payload:id
      })

       } catch (error){
        dispatch({
        type:'rejected',
        payload:'There was an error deleting city...'
      })
    }
}

return( <CitiesContext.Provider value={{cities, isLoading, currentCity, getCity,createCity, deleteCity,error}} >
  {children}
</CitiesContext.Provider>)
}


function useCities(){
    const context =useContext(CitiesContext);
    if(context===undefined){
        throw new Error ('useCities must be used within a CitiesProvider')
    }
    return context;
}

export {CitiesContext, CitiesProvider , useCities}; 