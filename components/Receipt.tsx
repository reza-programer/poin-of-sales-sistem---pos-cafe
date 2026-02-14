'use client'

import { useRef } from 'react'
import { CartItem } from '@/types'

interface ReceiptProps {
    isOpen: boolean
    onClose: () => void
    transactionData: {
        id: number
        customerName: string
        tableNumber: string
        floor: string
        paymentMethod: string
        notes?: string
        paidAmount?: number
        change?: number
        items: CartItem[]
        subtotal: number
        tax: number
        discount: number
        total: number
        createdAt: string
    }
}

export default function Receipt({ isOpen, onClose, transactionData }: ReceiptProps) {
    const receiptRef = useRef<HTMLDivElement>(null)

    const handlePrint = () => {
        window.print()
    }

    if (!isOpen) return null

    return (
        <>
            {/* Modal Overlay */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm print-container">
                <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:static">
                    {/* Header */}
                    <div className="px-8 py-6 bg-gradient-to-r from-emerald-600 to-teal-600 flex items-center justify-between">
                        <div>
                            <h2 className="text-3xl font-serif font-bold text-white mb-1">✅ Transaksi Berhasil!</h2>
                            <p className="text-emerald-100 text-sm">Terima kasih atas pesanan Anda</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors flex items-center justify-center"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Receipt Preview */}
                    <div className="p-8 max-h-[70vh] overflow-y-auto receipt-preview-container">
                        <div ref={receiptRef} className="receipt-content">
                            {/* Receipt Content (will be styled for printing) */}
                            <div className="bg-white p-8 border-2 border-dashed border-amber-300 rounded-2xl">
                                {/* Cafe Header */}
                                <div className="text-center mb-6 pb-6 border-b-2 border-dashed border-amber-200">
                                    <div className="w-16 h-16 bg-gradient-to-br from-amber-600 to-orange-600 rounded-2xl flex items-center justify-center text-white font-serif font-black text-3xl mx-auto mb-3 shadow-lg">
                                        K
                                    </div>
                                    <h1 className="text-3xl font-serif font-black bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent mb-1">
                                        Kezot Cafe
                                    </h1>
                                    <p className="text-sm text-amber-600">Jl. Kopi Nikmat No. 123, Jakarta</p>
                                    <p className="text-sm text-amber-600">Telp: (021) 1234-5678</p>
                                </div>

                                {/* Transaction Info */}
                                <div className="mb-6 space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-amber-600">No. Transaksi:</span>
                                        <span className="font-bold text-amber-900">#{transactionData.id.toString().padStart(6, '0')}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-amber-600">Tanggal:</span>
                                        <span className="font-medium text-amber-900">
                                            {new Date(transactionData.createdAt).toLocaleString('id-ID', {
                                                dateStyle: 'medium',
                                                timeStyle: 'short'
                                            })}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-amber-600">Kasir:</span>
                                        <span className="font-medium text-amber-900">Admin</span>
                                    </div>
                                </div>

                                {/* Customer Info */}
                                <div className="mb-6 p-4 bg-amber-50 rounded-xl space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-amber-600">Nama:</span>
                                        <span className="font-bold text-amber-900">{transactionData.customerName}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-amber-600">Meja:</span>
                                        <span className="font-medium text-amber-900">{transactionData.tableNumber}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-amber-600">Lantai:</span>
                                        <span className="font-medium text-amber-900">{transactionData.floor === 'VIP' ? 'VIP Room' : `Lantai ${transactionData.floor}`}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-amber-600">Pembayaran:</span>
                                        <span className="font-bold text-amber-900">{transactionData.paymentMethod}</span>
                                    </div>
                                </div>

                                {/* Items */}
                                <div className="mb-6">
                                    <div className="border-b-2 border-dashed border-amber-200 pb-2 mb-4">
                                        <h3 className="font-bold text-amber-900">Detail Pesanan</h3>
                                    </div>
                                    <div className="space-y-3">
                                        {transactionData.items.map((item, index) => (
                                            <div key={index} className="flex justify-between items-start text-sm">
                                                <div className="flex-1">
                                                    <p className="font-semibold text-amber-900">{item.name}</p>
                                                    <p className="text-xs text-amber-600">
                                                        {item.quantity} x Rp {item.price.toLocaleString('id-ID')}
                                                    </p>
                                                </div>
                                                <span className="font-bold text-amber-900">
                                                    Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Notes */}
                                {transactionData.notes && (
                                    <div className="mb-6 p-4 bg-amber-50 rounded-xl">
                                        <p className="text-xs text-amber-600 mb-1">Catatan:</p>
                                        <p className="text-sm text-amber-900">{transactionData.notes}</p>
                                    </div>
                                )}

                                {/* Totals */}
                                <div className="border-t-2 border-dashed border-amber-200 pt-4 space-y-2 text-sm mb-6">
                                    <div className="flex justify-between">
                                        <span className="text-amber-600">Subtotal:</span>
                                        <span className="font-medium text-amber-900">Rp {transactionData.subtotal.toLocaleString('id-ID')}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-amber-600">Pajak (10%):</span>
                                        <span className="font-medium text-amber-900">Rp {transactionData.tax.toLocaleString('id-ID')}</span>
                                    </div>
                                    {transactionData.discount > 0 && (
                                        <div className="flex justify-between text-emerald-600">
                                            <span>Diskon:</span>
                                            <span className="font-medium">-Rp {transactionData.discount.toLocaleString('id-ID')}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between text-lg font-bold pt-2 border-t border-amber-200">
                                        <span className="text-amber-900">TOTAL:</span>
                                        <span className="bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent">
                                            Rp {transactionData.total.toLocaleString('id-ID')}
                                        </span>
                                    </div>

                                    {/* Payment details for cash */}
                                    {transactionData.paymentMethod === 'Tunai' && transactionData.paidAmount && (
                                        <>
                                            <div className="flex justify-between pt-2 border-t border-dashed border-amber-200">
                                                <span className="text-amber-600">Uang Dibayar:</span>
                                                <span className="font-bold text-amber-900">Rp {transactionData.paidAmount.toLocaleString('id-ID')}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-emerald-600 font-bold">Kembalian:</span>
                                                <span className="font-bold text-emerald-600">Rp {(transactionData.change || 0).toLocaleString('id-ID')}</span>
                                            </div>
                                        </>
                                    )}
                                </div>

                                {/* Footer */}
                                <div className="text-center pt-6 border-t-2 border-dashed border-amber-200 space-y-2">
                                    <p className="text-sm font-semibold text-amber-900">Terima kasih atas kunjungan Anda! ☕</p>
                                    <p className="text-xs text-amber-600">Selamat menikmati pesanan Anda</p>
                                    <p className="text-xs text-amber-500 mt-4">~ Struk ini adalah bukti pembayaran yang sah ~</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="px-8 py-6 bg-gray-50 border-t border-gray-200 flex gap-4">
                        <button
                            onClick={handlePrint}
                            className="flex-1 py-3 px-6 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold rounded-xl shadow-lg transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
                        >
                            <span>🖨️</span>
                            <span>Cetak Struk</span>
                        </button>
                        <button
                            onClick={onClose}
                            className="flex-1 py-3 px-6 bg-white border-2 border-amber-300 text-amber-900 font-bold rounded-xl hover:bg-amber-50 transition-all"
                        >
                            Tutup
                        </button>
                    </div>
                </div>
            </div>

            {/* Print Styles */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @media print {
                    /* Standard print isolation: hide body, show only the targeted container */
                    body {
                        visibility: hidden !important;
                        background: white !important;
                    }
                    
                    .receipt-content, .receipt-content * {
                        visibility: visible !important;
                    }
                    
                    .receipt-content {
                        position: absolute !important;
                        left: 0 !important;
                        top: 0 !important;
                        width: 100% !important;
                        margin: 0 !important;
                        padding: 0 !important;
                        background: white !important;
                    }

                    /* Disable all screen-only fancy effects */
                    .bg-clip-text {
                        background-clip: unset !important;
                        -webkit-background-clip: unset !important;
                        color: #1a1a1a !important;
                        background-image: none !important;
                    }

                    .text-transparent {
                        color: #1a1a1a !important;
                    }

                    .bg-gradient-to-r, .bg-gradient-to-br, .bg-gradient-to-t {
                        background: none !important;
                        background-color: transparent !important;
                    }

                    /* Force black text for contrast */
                    h1, h2, h3, h4, p, span, div {
                        color: #000000 !important;
                        text-shadow: none !important;
                    }

                    /* Ensure borders and lines are sharp */
                    .border-dashed {
                        border-style: dashed !important;
                        border-color: #333 !important;
                        border-width: 1px !important;
                    }

                    .border-b-2, .border-t-2 {
                        border-bottom-width: 1px !important;
                        border-top-width: 1px !important;
                        border-color: #333 !important;
                    }

                    /* Remove shadows and inter-modal effects */
                    .shadow-lg, .shadow-2xl, .shadow-xl {
                        box-shadow: none !important;
                    }

                    /* thermal printer optimization or A4 */
                    @page {
                        margin: 0.5cm;
                        size: auto;
                    }

                    /* CRITICAL: Force all parents to be visible and unconstrained */
                    .receipt-preview-container, 
                    .receipt-preview-container > div,
                    [role="dialog"], 
                    .relative {
                        overflow: visible !important;
                        max-height: none !important;
                        height: auto !important;
                        display: block !important;
                    }
                }
            ` }} />
        </>
    )
}
