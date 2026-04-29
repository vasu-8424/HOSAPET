import { QrCode } from 'lucide-react';

const QRSection = () => {
  return (
    <div className="bg-gradient-to-br from-primary-50 to-pink-50 p-8 rounded-3xl shadow-lg border border-white text-center">
      <div className="flex justify-center mb-4 text-primary-500">
        <QrCode size={32} />
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-2">Scan for More Info</h3>
      <p className="text-slate-600 text-sm mb-6">Scan this QR code using your smartphone camera to quickly save our contact details and apply.</p>
      
      <div className="bg-white p-4 rounded-2xl shadow-sm inline-block">
        <img 
          src="/QR.png" 
          alt="DPPS Hospet QR Code" 
          className="w-48 h-48 object-cover rounded-xl"
        />
      </div>
    </div>
  );
};

export default QRSection;
