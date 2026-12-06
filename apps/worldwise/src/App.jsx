import { lazy , Suspense} from 'react';
import { HashRouter, Routes, Route, Navigate  } from 'react-router-dom';

import CountryList from './components/CountryList';
import City from './components/City';
import CityList from './components/CityList';
import Form from './components/Form';
import SpinnerFullPage from './components/SpinnerFullPage.jsx';

import {CitiesProvider} from './contexts/CitiesContext.jsx';
import {AuthProvider} from './contexts/FakeAuthContext.jsx'
import ProtectedRoute from './pages/ProtectedRoute.jsx';

// import Product from './pages/Product';
// import Pricing from './pages/Pricing';
// import HomePage from './pages/HomePage';
// import PageNotFound from './pages/PageNotFound';
// import AppLayout from  './pages/AppLayout';
// import Login from './pages/Login'

const HomePage = lazy(() => import('./pages/HomePage'));
const Product = lazy(() => import('./pages/Product'));
const Pricing = lazy(() => import('./pages/Pricing'));
const PageNotFound = lazy(() => import('./pages/PageNotFound'));
const AppLayout = lazy(() => import('./pages/AppLayout'));
const Login = lazy(() => import('./pages/Login'));


// dist/assets/index-CwN7KeJG.css   30.56 kB │ gzip:   5.07 kB
// dist/assets/index-CJTGW1LJ.js   573.70 kB │ gzip: 169.49 kB



function App() {

  return (
  <AuthProvider>
  <CitiesProvider>    
    <HashRouter>
    <Suspense fallback={<SpinnerFullPage/>}>
     <Routes>
      <Route index element={<HomePage/>} />
      <Route path="/Product" element={<Product/>} />
      <Route path="/Pricing" element={<Pricing/>} />
       <Route path='/app' element={<ProtectedRoute><AppLayout /></ProtectedRoute>} >
      <Route index element={<Navigate replace to='cities' />} />
      <Route path='cities/:id' element={<City  />} />
      <Route path='cities' element={<CityList  />} />
      <Route path='countries' element={<CountryList  />} />
      <Route path='form' element={<Form/>}/>
       </Route>
    <Route path='/login' element={<Login/>}/>
    <Route path='*' element={<PageNotFound/>} />
   </Routes>
   </Suspense>
  </HashRouter>
</CitiesProvider>
</AuthProvider>
  )
}

export default App