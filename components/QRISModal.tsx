'use client'

import { useState, useEffect } from 'react'

interface QRISModalProps {
    isOpen: boolean
    onClose: () => void
    onConfirmPayment: () => void
    total: number
    transactionId: number
    qrCodeUrl?: string
    loading?: boolean
}

export default function QRISModal({ isOpen, onClose, onConfirmPayment, total, transactionId, qrCodeUrl, loading = false }: QRISModalProps) {
    const [timeLeft, setTimeLeft] = useState(300) // 5 minutes in seconds

    useEffect(() => {
        if (!isOpen) {
            setTimeLeft(300)
            return
        }

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer)
                    return 0
                }
                return prev - 1
            })
        }, 1000)

        return () => clearInterval(timer)
    }, [isOpen])

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins}:${secs.toString().padStart(2, '0')}`
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-sm bg-gradient-to-br from-white to-blue-50/30 rounded-3xl shadow-2xl overflow-hidden animate-slideUp">
                {/* Header */}
                <div className="relative px-6 py-5 bg-gradient-to-r from-blue-600 to-indigo-600">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
                    <div className="relative flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                <span className="text-2xl">📱</span>
                            </div>
                            <div>
                                <h2 className="text-xl font-serif font-bold text-white">Pembayaran QRIS</h2>
                                <p className="text-blue-100 text-[10px]">Scan QR untuk bayar</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors flex items-center justify-center text-lg"
                        >
                            ✕
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-4">
                    {/* Timer */}
                    <div className="flex items-center justify-between p-2.5 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border-2 border-amber-200">
                        <div className="flex items-center gap-2">
                            <span className="text-base">⏱️</span>
                            <span className="text-xs font-semibold text-amber-900">Waktu tersisa</span>
                        </div>
                        <span className={`text-lg font-black font-mono ${timeLeft < 60 ? 'text-red-600 animate-pulse' : 'text-amber-900'}`}>
                            {formatTime(timeLeft)}
                        </span>
                    </div>

                    {/* QR Code */}
                    <div className="bg-white rounded-2xl p-4 shadow-md border-2 border-blue-100">
                        <div className="text-center mb-3">
                            <h3 className="text-base font-bold text-gray-800 mb-0.5">Kezot Cafe</h3>
                            <p className="text-[10px] text-gray-500">ID Transaksi: #{transactionId}</p>
                        </div>

                        {/* QR Code Image */}
                        <div className="flex justify-center mb-3">
                            <div className="relative w-48 h-48 bg-white rounded-xl border-4 border-blue-500 p-2 shadow-lg">
                                {loading ? (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <div className="text-center">
                                            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-3"></div>
                                            <p className="text-sm text-gray-600">Generating QR...</p>
                                        </div>
                                    </div>
                                ) : qrCodeUrl ? (
                                    <img
                                        src={qrCodeUrl}
                                        alt="QRIS QR Code"
                                        className="w-full h-full object-contain rounded-lg"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg flex items-center justify-center">
                                        <p className="text-sm text-gray-500">QR Code tidak tersedia</p>
                                    </div>
                                )}
                                {/* QRIS Logo */}
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg">
                                    QRIS
                                </div>
                            </div>
                        </div>

                        {/* Amount */}
                        <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                            <p className="text-xs text-gray-600 mb-1">Total Pembayaran</p>
                            <p className="text-3xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                Rp {total.toLocaleString('id-ID')}
                            </p>
                        </div>
                    </div>

                    {/* Instructions */}
                    <div className="bg-blue-50 rounded-xl p-3 border border-blue-200">
                        <h4 className="font-bold text-xs text-blue-900 mb-1.5 flex items-center gap-2">
                            <span>💡</span>
                            <span>Cara Pembayaran:</span>
                        </h4>
                        <ol className="text-[10px] text-blue-800 space-y-1 ml-5">
                            <li className="list-decimal">Buka aplikasi e-wallet atau mobile banking</li>
                            <li className="list-decimal">Pilih menu Scan QR atau QRIS</li>
                            <li className="list-decimal">Arahkan kamera ke QR code</li>
                            <li className="list-decimal">Klik tombol "Sudah Bayar" di bawah</li>
                        </ol>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3">
                        <button
                            onClick={onClose}
                            className="flex-1 py-3 px-4 bg-white border-2 border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-all text-sm"
                        >
                            Batal
                        </button>
                        <button
                            onClick={onConfirmPayment}
                            disabled={timeLeft === 0}
                            className="flex-1 py-3 px-4 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-bold rounded-xl shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
                        >
                            <span>✅</span>
                            <span>Sudah Bayar</span>
                        </button>
                    </div>

                    {timeLeft === 0 && (
                        <div className="text-center p-3 bg-red-50 rounded-xl border border-red-200">
                            <p className="text-sm font-bold text-red-600">⚠️ Waktu pembayaran habis. Silakan buat pesanan baru.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
