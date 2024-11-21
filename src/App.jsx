import './App.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './pages/Home';
import TicketCheck from './pages/TicketCheck';
import ErrorPage from './pages/ErrorPage';
import Header from './components/Header';
import Layout from './pages/Layout';
import GlobalVariableProvider from './context/GlobalVariableProvider';


function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />, // Wrap routes with the layout
      errorElement: <ErrorPage />,
      children: [
        { path: "/", element: <Home /> },
        { path: "ticket/:ticketNumber", element: <TicketCheck /> },
      ],
    },
  ]);
  

  return (
    <GlobalVariableProvider>

    <div className='  h-screen  max-w-[1640px]    px-4 py-8   md:px-24 md:py-16    mx-auto overflow-y-hidden  '>
   
      <RouterProvider router={router} />
    </div>
    </GlobalVariableProvider>
  )
}

export default App
