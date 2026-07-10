import logo from '@/assets/logo.png';

export function Footer() {
  return (
    <footer className="mt-6 border-t border-gray-200">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-2 px-6 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-2">
          <img src={logo} alt="TasteTrial" className="h-12 w-12" />
          <span className="text-base font-medium text-gray-700">TasteTrial</span>
        </div>
        <p className="text-xs text-gray-400">
          Restaurant data and photos provided by Google Places
        </p>
      </div>
    </footer>
  );
}