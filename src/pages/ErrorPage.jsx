import { Link, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();

  return (
    <div className="h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold text-red-600">Oops!</h1>
      <p className="text-lg mt-4">Something went wrong.</p>
      <p className="mt-2 text-gray-500">
        {error?.statusText || error?.message || "Unknown error"}
      </p>
      <Link to="/" className="mt-6 px-4 py-2 bg-blue-500 text-white rounded">
        Go Back Home
      </Link>
    </div>
  );
};

export default ErrorPage;
