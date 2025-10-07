import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'
import { Home } from './pages/home'
import { Start } from './pages/inicio'
import { GalleryAmp } from './pages/galleryamp'
import { Gallery } from './pages/gallery'

const router = createBrowserRouter([
  {path: "/", element: <Home />},
  {path: "/home", element: <Home />},
  {path: "/start", element: <Start />},
  {path: "/galleryamp", element: <GalleryAmp />},
  {path: "/gallery", element: <Gallery />},
  {path: "*", element: <Home />}, 
])


function App() {
return (

    <div className=' w-screen  flex justify-center items-center flex-col gap-40 overflow-x-hidden'>
        <RouterProvider router={router} />
    </div>
  )
  }
  
export default App
