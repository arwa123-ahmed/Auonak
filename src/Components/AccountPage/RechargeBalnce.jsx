import React, { useState } from "react";

export default function BalanceSection({ balanceData }) {
    const [selectedAmount, setSelectedAmount] = useState(null);
    const [uploadedFile, setUploadedFile] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const amounts = [199, 499, 999]; 
    const handleFileUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            setUploadedFile(file);
        }
    };

    const handleSubmit = () => {
        if (selectedAmount && uploadedFile) {
            // api
            setIsSubmitted(true);
            setTimeout(() => {
                setIsSubmitted(false);
                setSelectedAmount(null);
                setUploadedFile(null);
            }, 3000);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-auto my-6 md:max-w-2xl md:p-12 lg:max-w-3xl">
            <h2 className="text-3xl font-bold text-green-600 mb-6 text-center bg-gradient-to-r from-green-500 to-green-700 bg-clip-text text-transparent">
                Recharge Balance
            </h2>

            {!isSubmitted ? (
                <>
                    {/* عرض الرصيد الحالي */}
                    <div className="mb-6 p-4 bg-green-50 rounded-xl border border-green-200">
                        <p className="text-sm text-gray-600">Current Balance</p>
                        <p className="text-2xl font-bold text-green-600">
                            {balanceData?.total?.minutes || 0} min ({balanceData?.total?.currency || 'EGP'})
                        </p>
                    </div>

                    {/* اختيار المبلغ */}
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Choose Amount (EGP)</h3>
                        <div className="grid grid-cols-3 gap-3">
                            {amounts.map((amount) => (
                                <button
                                    key={amount}
                                    onClick={() => setSelectedAmount(amount)}
                                    className={`px-4 py-2 rounded-xl border-2 transition-all duration-200 ${selectedAmount === amount
                                            ? "border-green-600 bg-green-100 text-green-700 shadow-lg"
                                            : "border-gray-300 bg-white text-gray-700 hover:border-green-400 hover:shadow-md"
                                        }`}
                                >
                                    <span className="text-xl font-bold">{amount}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* رفع الصورة */}
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Upload Transfer Screenshot</h3>
                        <label className="block">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileUpload}
                                className="hidden"
                            />
                            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-green-400 transition-colors">
                                {uploadedFile ? (
                                    <div>
                                        <p className="text-green-600 font-semibold">File Selected: {uploadedFile.name}</p>
                                        <img
                                            src={URL.createObjectURL(uploadedFile)}
                                            alt="Preview"
                                            className="mt-2 max-h-20 mx-auto rounded"
                                        />
                                    </div>
                                ) : (
                                    <div>
                                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                        </svg>
                                        <p className="mt-2 text-sm text-gray-600">Click to upload screenshot</p>
                                    </div>
                                )}
                            </div>
                        </label>
                    </div>

                    {/* زر الإرسال */}
                    <button
                        onClick={handleSubmit}
                        disabled={!selectedAmount || !uploadedFile}
                        className={`w-full py-2 rounded-xl font-bold text-white transition-all duration-200 ${selectedAmount && uploadedFile
                                ? "bg-green-600 hover:bg-green-700 shadow-lg hover:shadow-xl"
                                : "bg-gray-300 cursor-not-allowed"
                            }`}
                    >
                        Submit Recharge
                    </button>
                </>
            ) : (
                /* رسالة النجاح */
                <div className="text-center">
                    <div className="mb-4">
                        <svg className="mx-auto h-16 w-16 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-green-600 mb-2">Recharge Submitted!</h3>
                    <p className="text-gray-600">The review will be completed as soon as possible</p>
                </div>
            )}
        </div>
    );
}
