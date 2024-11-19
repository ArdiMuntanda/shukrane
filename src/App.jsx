import './App.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './pages/Home';
import TicketCheck from './pages/TicketCheck';
import ErrorPage from './pages/ErrorPage';
import Header from './components/Header';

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
]);

  return (
    <div className='  h-screen  max-w-[1640px]    px-4 py-8   md:px-24 md:py-16    mx-auto overflow-y-hidden  bg-[#818181]'>
   
      <RouterProvider router={router} />
    </div>
  )
}

export default App
