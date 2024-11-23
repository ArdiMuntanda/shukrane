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
],
{
  future: {
    v7_skipActionErrorRevalidation: true,
    v7_relativeSplatPath: true,
    v7_fetcherPersist: true,v7_normalizeFormMethod: true,
    v7_partialHydration: true,
  }
});

  return (
    <main className='w-[100vw] h-[100vh] overflow-hidden bg-slate-200'>
      <RouterProvider future={{
    v7_startTransition: true, v7_relativeSplatPath: true, v7_fetcherPersist: true, v7_normalizeFormMethod: true, v7_partialHydration: true,
  }} router={router} />
    </main>
  )
}

export default App
