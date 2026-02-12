'use client'

import { useState } from 'react'

interface CheckoutModalProps {
    isOpen: boolean
    onClose: () => void
    onSubmit: (data: CheckoutFormData) => void
    total: number
    loading: boolean
}

export interface CheckoutFormData {
    customerName: string
    tableNumber: string
    floor: string
    paymentMethod: string
    notes: string
    paidAmount: number
    change: number
}

export default function CheckoutModal({ isOpen, onClose, onSubmit, total, loading }: CheckoutModalProps) {
    const [formData, setFormData] = useState<CheckoutFormData>({
        customerName: '',
        tableNumber: '',
        floor: '1',
        paymentMethod: 'QRIS',
        notes: '',
        paidAmount: 0,
        change: 0
    })

    const [errors, setErrors] = useState<Partial<CheckoutFormData>>({})

    const validate = () => {
        const newErrors: Partial<CheckoutFormData> = {}

        if (!formData.customerName.trim()) {
            newErrors.customerName = 'Nama wajib diisi'
        }

        if (!formData.tableNumber.trim()) {
            newErrors.tableNumber = 'Nomor meja wajib diisi'
        }

        // Validate payment for cash only
        if (formData.paymentMethod === 'Tunai') {
            if (!formData.paidAmount || formData.paidAmount < total) {
                newErrors.paidAmount = 'Uang dibayar kurang'
            }
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (validate()) {
            onSubmit(formData)
        }
    }

    const handleChange = (field: keyof CheckoutFormData, value: string | number) => {
        const newFormData = { ...formData, [field]: value }

        // Calculate change when paid amount changes
        if (field === 'paidAmount') {
            const paid = typeof value === 'number' ? value : parseFloat(value) || 0
            newFormData.change = paid > total ? paid - total : 0
        }

        // Reset paid amount and change when payment method changes from Tunai
        if (field === 'paymentMethod' && value !== 'Tunai') {
            newFormData.paidAmount = 0
            newFormData.change = 0
        }

        setFormData(newFormData)

        // Clear error when user types
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: undefined }))
        }
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-md bg-gradient-to-br from-white to-amber-50/30 rounded-2xl shadow-2xl overflow-hidden animate-slideUp">
                {/* Header */}
                <div className="relative px-6 py-4 bg-gradient-to-r from-amber-600 to-orange-600">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
                    <div className="relative flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-serif font-bold text-white">Detail Pesanan</h2>
                            <p className="text-amber-100 text-xs">Lengkapi informasi</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors flex items-center justify-center text-lg"
                        >
                            ✕
                        </button>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-5 space-y-3 max-h-[70vh] overflow-y-auto">
                    {/* Nama Pelanggan */}
                    <div>
                        <label className="block text-xs font-bold text-amber-900 mb-1">
                            Nama Pelanggan <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={formData.customerName}
                            onChange={(e) => handleChange('customerName', e.target.value)}
                            className={`w-full px-3 py-2 text-sm bg-white border-2 rounded-lg outline-none transition-all ${errors.customerName
                                    ? 'border-red-400 focus:border-red-500'
                                    : 'border-amber-200 focus:border-amber-400'
                                }`}
                            placeholder="Nama pelanggan"
                        />
                        {errors.customerName && (
                            <p className="mt-1 text-xs text-red-500">⚠️ {errors.customerName}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        {/* Nomor Meja */}
                        <div>
                            <label className="block text-xs font-bold text-amber-900 mb-1">
                                No Meja <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.tableNumber}
                                onChange={(e) => handleChange('tableNumber', e.target.value)}
                                className={`w-full px-3 py-2 text-sm bg-white border-2 rounded-lg outline-none transition-all ${errors.tableNumber
                                        ? 'border-red-400 focus:border-red-500'
                                        : 'border-amber-200 focus:border-amber-400'
                                    }`}
                                placeholder="No. 5"
                            />
                            {errors.tableNumber && (
                                <p className="mt-1 text-xs text-red-500">⚠️ {errors.tableNumber}</p>
                            )}
                        </div>

                        {/* Lantai */}
                        <div>
                            <label className="block text-xs font-bold text-amber-900 mb-1">
                                Lantai
                            </label>
                            <select
                                value={formData.floor}
                                onChange={(e) => handleChange('floor', e.target.value)}
                                className="w-full px-3 py-2 text-sm bg-white border-2 border-amber-200 rounded-lg outline-none focus:border-amber-400 transition-all"
                            >
                                <option value="1">Lantai 1</option>
                                <option value="2">Lantai 2</option>
                                <option value="3">Lantai 3</option>
                                <option value="VIP">VIP</option>
                            </select>
                        </div>
                    </div>

                    {/* Metode Pembayaran */}
                    <div>
                        <label className="block text-xs font-bold text-amber-900 mb-1">
                            Metode Pembayaran
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            {[
                                { value: 'QRIS', icon: '📱', label: 'QRIS' },
                                { value: 'Tunai', icon: '💵', label: 'Tunai' },
                                { value: 'Debit', icon: '💳', label: 'Debit' },
                                { value: 'Kredit', icon: '💳', label: 'Kredit' }
                            ].map((method) => (
                                <label
                                    key={method.value}
                                    className={`relative flex items-center gap-2 p-2 rounded-lg border-2 cursor-pointer transition-all ${formData.paymentMethod === method.value
                                            ? 'border-amber-500 bg-amber-50'
                                            : 'border-amber-200 bg-white hover:border-amber-300'
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value={method.value}
                                        checked={formData.paymentMethod === method.value}
                                        onChange={(e) => handleChange('paymentMethod', e.target.value)}
                                        className="sr-only"
                                    />
                                    <span className="text-base">{method.icon}</span>
                                    <span className="font-semibold text-xs text-amber-900">{method.label}</span>
                                    {formData.paymentMethod === method.value && (
                                        <span className="absolute top-1 right-1 text-amber-600 text-xs">✓</span>
                                    )}
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Uang Dibayar - Only show for Tunai */}
                    {formData.paymentMethod === 'Tunai' && (
                        <div className="bg-amber-50 p-3 rounded-lg border-2 border-amber-200 space-y-2">
                            <div>
                                <label className="block text-xs font-bold text-amber-900 mb-1">
                                    Uang Dibayar <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    value={formData.paidAmount || ''}
                                    onChange={(e) => handleChange('paidAmount', parseFloat(e.target.value) || 0)}
                                    className={`w-full px-3 py-2 text-sm bg-white border-2 rounded-lg outline-none transition-all ${errors.paidAmount
                                            ? 'border-red-400 focus:border-red-500'
                                            : 'border-amber-200 focus:border-amber-400'
                                        }`}
                                    placeholder="Masukkan uang dibayar"
                                    min={0}
                                />
                                {errors.paidAmount && (
                                    <p className="mt-1 text-xs text-red-500">⚠️ {errors.paidAmount}</p>
                                )}
                            </div>

                            {formData.paidAmount > 0 && (
                                <div className="flex justify-between items-center pt-2 border-t border-amber-300">
                                    <span className="text-xs font-bold text-amber-900">Kembalian:</span>
                                    <span className="text-base font-black text-emerald-600">
                                        Rp {formData.change.toLocaleString('id-ID')}
                                    </span>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Catatan */}
                    <div>
                        <label className="block text-xs font-bold text-amber-900 mb-1">
                            Catatan (Opsional)
                        </label>
                        <textarea
                            value={formData.notes}
                            onChange={(e) => handleChange('notes', e.target.value)}
                            rows={2}
                            className="w-full px-3 py-2 text-sm bg-white border-2 border-amber-200 rounded-lg outline-none focus:border-amber-400 transition-all resize-none"
                            placeholder="Catatan khusus..."
                        />
                    </div>

                    {/* Total */}
                    <div className="flex items-center justify-between p-3 bg-gradient-to-r from-amber-100 to-orange-100 rounded-lg border-2 border-amber-200">
                        <span className="text-sm font-bold text-amber-900">Total</span>
                        <span className="text-xl font-black bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent">
                            Rp {total.toLocaleString('id-ID')}
                        </span>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-2 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="flex-1 py-2.5 px-4 bg-white border-2 border-amber-300 text-amber-900 font-bold rounded-lg hover:bg-amber-50 transition-all disabled:opacity-50 text-sm"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 py-2.5 px-4 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold rounded-lg shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2 text-sm"
                        >
                            {loading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    <span>Proses...</span>
                                </>
                            ) : (
                                <>
                                    <span>✅</span>
                                    <span>Konfirmasi</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
