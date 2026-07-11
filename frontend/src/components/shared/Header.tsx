import logo from '@/assets/logo.png';

export function Header() {
  return (
    <div className="flex items-center gap-2">
      <img src={logo} alt="TasteTrial" className="h-12 w-12" />
      <span className="text-md font-semibold text-gray-900">TasteTrial</span>
    </div>
  );
}