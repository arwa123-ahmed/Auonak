// BalancePopup.jsx
import React from "react";

export default function BalancePopup({ show, onClose, balanceData }) {
  if (!show) return null;

  // إضافة تحقق لتجنب الأخطاء إذا كان balanceData غير موجود
  if (!balanceData) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-xl p-6 max-w-lg w-full mx-4 relative">
          <button
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-3xl font-bold"
            onClick={onClose}
          >
            ×
          </button>
          <h2 className="text-2xl font-bold text-green-600 mb-6 text-center">
            Balance Details
          </h2>
          <p className="text-center text-gray-500">No balance data available.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-lg w-full mx-4 relative">
        {/* close btn */}
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-3xl font-bold"
          onClick={onClose}
        >
          ×
        </button>

        <h2 className="text-2xl font-bold text-green-600 mb-6 text-center">
          Balance Details
        </h2>

        {/* table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-green-300 ">
                <th className="py-2 px-4 border-b border-gray-300">Balance</th>
                <th className="py-2 px-4 border-b border-gray-300">Min</th>
                <th className="py-2 px-4 border-b border-gray-300">Currency</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-green-50">
                <td className="py-2 px-4 border-b border-gray-200">Basic Balance</td>
                <td className="py-2 px-4 border-b border-gray-200">{balanceData.basicCharge?.minutes || 0}</td>
                <td className="py-2 px-4 border-b border-gray-200">{balanceData.basicCharge?.currency || 'N/A'}</td>
              </tr>
              <tr className="hover:bg-green-50">
                <td className="py-2 px-4 border-b border-gray-200">Volunteering Balance</td> {/* إصلاح الإملاء */}
                <td className="py-2 px-4 border-b border-gray-200">{balanceData.VolunteeringBalance?.minutes || 0}</td> {/* إصلاح الإملاء */}
                <td className="py-2 px-4 border-b border-gray-200">{balanceData.VolunteeringBalance?.currency || 'N/A'}</td> {/* إصلاح الإملاء */}
              </tr>
              <tr className="font-semibold bg-green-50">
                <td className="py-2 px-4 border-t border-gray-300">Total</td>
                <td className="py-2 px-4 border-t border-gray-300">{balanceData.total?.minutes || 0}</td>
                <td className="py-2 px-4 border-t border-gray-300">{balanceData.total?.currency || 'N/A'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
