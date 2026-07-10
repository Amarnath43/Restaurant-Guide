import logo from '@/assets/logo.png';

export function Header() {
  return (
    <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl ">
          <div className="flex items-center gap-2 px-3 py-2">
            <div className="flex items-center justify-center rounded-lg">
              <img src={logo} alt="TasteTrial" className="h-12 w-12" />
            </div>
           <span className="text-md font-semibold text-gray-900">TasteTrial</span>
          </div>
        
        </div>
      </div>
  );
}

