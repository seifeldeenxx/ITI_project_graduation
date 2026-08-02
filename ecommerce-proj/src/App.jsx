import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css'
import Home from './components/Home/Home';
import Navbar from './components/Navbar/Navbar';
import Layout from './components/Layout/Layout';
import Shop from './components/Shop/Shop';
import Notfound from './components/Notfound/Notfound';
import ProductDetails from './components/productInfo/profuctInfo';
import About from './components/About/About';

function App() {

const router= createBrowserRouter([
  {path:'/',element:<Layout />,children: [
    {index:true,element:<Home />},
    {path:'/shop',element:<Shop />},
    {path:'/about',element:<About />},
    {path:'/shop/:id',element:<ProductDetails />},
    {path:'*',element:<Notfound />},
  ]}
])

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
