import './App.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './pages/Home';
import TicketCheck from './pages/TicketCheck';
import ErrorPage from './pages/ErrorPage';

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
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
