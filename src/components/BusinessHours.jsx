import { Clock } from 'lucide-react';

const BusinessHours = () => {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 bg-pink-100 text-pink-500 rounded-full flex items-center justify-center">
          <Clock size={24} />
        </div>
        <h3 className="text-2xl font-bold text-slate-800">Business Hours</h3>
      </div>
      
      <ul className="space-y-4">
        <li className="flex justify-between items-center py-3 border-b border-slate-50 border-dashed">
          <span className="font-medium text-slate-600">Monday - Friday</span>
          <span className="font-bold text-primary-600 bg-primary-50 px-3 py-1 rounded-full text-sm">10:00 AM – 2:00 PM</span>
        </li>
        <li className="flex justify-between items-center py-3">
          <span className="font-medium text-slate-600">Saturday & Sunday</span>
          <span className="font-bold text-rose-500 bg-rose-50 px-3 py-1 rounded-full text-sm">Holiday</span>
        </li>
      </ul>
    </div>
  );
};

export default BusinessHours;
