import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';

export default function ModuleLayout({ title, icon, children }) {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-6 transition-colors">
          <FiArrowLeft /> Back to Dashboard
        </Link>
        <div className="flex items-center gap-3 mb-8">
          <span className="text-4xl">{icon}</span>
          <h1 className="text-2xl font-bold text-white">{title}</h1>
        </div>
        {children}
      </div>
    </div>
  );
}
