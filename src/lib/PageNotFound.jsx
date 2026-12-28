import { useLocation, Link } from 'react-router-dom';

export default function PageNotFound() {
  const location = useLocation();
  const pageName = location.pathname.substring(1);

  return (
    <div className="flex items-center justify-center px-6 py-24">
      <div className="w-full max-w-md text-center">
        <div className="space-y-2">
          <h1 className="text-7xl font-light text-stone-300">404</h1>
          <div className="mx-auto h-0.5 w-16 bg-stone-200"></div>
        </div>
        <div className="mt-6 space-y-3">
          <h2 className="text-2xl font-medium text-stone-800">Page Not Found</h2>
          <p className="leading-relaxed text-stone-500">
            The page <span className="font-medium text-stone-700">"{pageName}"</span> could not be found in this application.
          </p>
        </div>
        <div className="pt-8">
          <Link
            to="/"
            className="inline-flex items-center rounded-lg border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
