import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sun, Wifi, Bluetooth, Signal, Battery } from 'lucide-react';

const SystemHeader = () => {
  const [language, setLanguage] = useState("EN");

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between text-sm">
      
      <div className="flex items-center gap-4">
        <button className="p-1 hover:bg-gray-100 rounded">
          <ChevronLeft size={16} className="text-gray-600" />
        </button>
        <div className="text-gray-900">
          <div className="font-medium">Tue, Sep 2</div>
          <div className="text-gray-600">11:44 AM</div>
        </div>
      </div>

      
      <div className="flex items-center gap-2">
        <span className="text-gray-900 font-medium">29°C</span>
        <Sun size={16} className="text-yellow-500" />
      </div>

      
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Wifi size={14} className="text-gray-600" />
          <Bluetooth size={14} className="text-blue-600" />
          <Signal size={14} className="text-gray-600" />
          <div className="flex items-center gap-1">
            <Battery size={14} className="text-gray-600" />
            <span className="text-xs text-gray-600">87%</span>
          </div>
        </div>

        
        <div className="relative inline-flex items-center bg-gray-200 rounded-full p-1">
          <button
            onClick={() => setLanguage("EN")}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
              language === "EN"
                ? "bg-red-600 text-white"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage("JP")}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
              language === "JP"
                ? "bg-red-600 text-white"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            JP
          </button>
        </div>

        <button className="p-1 hover:bg-gray-100 rounded">
          <ChevronRight size={16} className="text-gray-600" />
        </button>
      </div>
    </div>
  );
};

export default SystemHeader;
