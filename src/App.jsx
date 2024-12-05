import './App.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './pages/Home';
import TicketCheck from './pages/TicketCheck';
import ErrorPage from './pages/ErrorPage';
import bg from './assets/bg desktop.png'

function App() {

  const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
        errorElement: <ErrorPage />,
    },
    {
        path: "/ticket/:ticketNumber",
        element: <TicketCheck />,
        errorElement: <ErrorPage />,
    },
],
{
  future: {
    v7_skipActionErrorRevalidation: true,
    v7_relativeSplatPath: true,
    v7_fetcherPersist: true,v7_normalizeFormMethod: true,
    v7_partialHydration: true,
  }
});

  return ( <>
    <main className='w-[100vw] h-[100vh] overflow-hidden' >
      <div className='w-[100%] h-[100%] absolute top-0 left-0 -z-10' style={{background: `url(${bg}) center center no-repeat`, backgroundSize: "cover"}}></div>
      <div className='w-[100%] h-[100%] absolute top-0 left-0 bg-black opacity-50 z-0 '></div>
      <RouterProvider future={{
    v7_startTransition: true, v7_relativeSplatPath: true, v7_fetcherPersist: true, v7_normalizeFormMethod: true, v7_partialHydration: true,
  }} router={router} />


    </main>
  </>
  )
}

export default App
