'use client'

import { CartItem } from '@/types'

interface CartProps {
    cart: CartItem[]
    removeFromCart: (productId: number) => void
    updateQuantity: (productId: number, delta: number) => void
    clearCart: () => void
    onCheckout: () => void
    loading: boolean
}

export default function Cart({ cart, removeFromCart, updateQuantity, clearCart, onCheckout, loading }: CartProps) {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

    return (
        <div className="flex flex-col h-full bg-white border-l border-[var(--color-cafe-200)] shadow-[-10px_0_30px_rgba(0,0,0,0.03)] z-30">

            {/* Header */}
            <div className="p-8 border-b border-dashed border-[var(--color-cafe-200)] bg-[var(--color-cafe-50)]">
                <div className="flex justify-between items-center mb-2">
                    <h2 className="text-2xl font-black tracking-tight text-[var(--color-cafe-900)]">Your Order</h2>
                    <div className="flex items-center gap-2">
                        <span className="bg-[var(--color-cafe-900)] text-white text-xs font-bold px-2.5 py-1 rounded-full">
                            {cart.reduce((acc, item) => acc + item.quantity, 0)} items
                        </span>
                    </div>
                </div>
                <p className="text-[var(--color-cafe-500)] text-sm">Table #04 • Dine In</p>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar bg-white">
                {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-[var(--color-cafe-300)] space-y-4">
                        <div className="w-20 h-20 bg-[var(--color-cafe-50)] rounded-full flex items-center justify-center mb-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                        </div>
                        <p className="font-medium text-[var(--color-cafe-400)]">No items added yet</p>
                    </div>
                ) : (
                    cart.map((item) => (
                        <div key={item.id} className="group relative flex gap-4 p-3 rounded-2xl hover:bg-[var(--color-cafe-50)] transition-colors border border-transparent hover:border-[var(--color-cafe-100)]">

                            {/* Optional: Small Image Thumbnail could go here */}

                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="font-bold text-[var(--color-cafe-900)] truncate pr-4 text-sm">{item.name}</h4>
                                    <p className="text-[var(--color-cafe-900)] text-sm font-bold whitespace-nowrap font-mono">
                                        {item.price.toLocaleString()}
                                    </p>
                                </div>

                                <div className="flex justify-between items-center mt-2">
                                    <div className="flex items-center gap-2 bg-white border border-[var(--color-cafe-200)] rounded-lg p-0.5 shadow-sm">
                                        <button
                                            onClick={() => updateQuantity(item.id, -1)}
                                            className="w-6 h-6 flex items-center justify-center rounded hover:bg-[var(--color-cafe-100)] text-[var(--color-cafe-600)] transition-colors"
                                        >
                                            -
                                        </button>
                                        <span className="w-6 text-center font-bold text-xs text-[var(--color-cafe-900)]">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, 1)}
                                            className="w-6 h-6 flex items-center justify-center rounded hover:bg-[var(--color-cafe-100)] text-[var(--color-cafe-900)] transition-colors"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <span className="text-xs text-[var(--color-cafe-500)] font-mono">
                                        {(item.price * item.quantity).toLocaleString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Footer */}
            <div className="p-8 bg-[var(--color-cafe-50)] border-t border-[var(--color-cafe-200)]">
                <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center text-[var(--color-cafe-600)] text-sm">
                        <span>Subtotal</span>
                        <span className="font-mono">{total.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-[var(--color-cafe-600)] text-sm">
                        <span>Tax (10%)</span>
                        <span className="font-mono">{(total * 0.1).toLocaleString()}</span>
                    </div>
                    <div className="border-t border-dashed border-[var(--color-cafe-300)] my-4"></div>
                    <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-[var(--color-cafe-900)]">Total</span>
                        <span className="text-2xl font-black text-[var(--color-cafe-900)] font-mono">
                            Rp {(total * 1.1).toLocaleString()}
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-4 gap-3">
                    <button
                        onClick={clearCart}
                        disabled={cart.length === 0 || loading}
                        className="col-span-1 py-4 rounded-xl border border-[var(--color-cafe-300)] text-[var(--color-cafe-600)] font-bold hover:bg-white hover:text-red-500 hover:border-red-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                    <button
                        onClick={onCheckout}
                        disabled={cart.length === 0 || loading}
                        className="col-span-3 py-4 rounded-xl bg-[var(--color-cafe-900)] hover:bg-[var(--color-cafe-800)] text-white font-bold shadow-lg shadow-[var(--color-cafe-900)]/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-95 flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <span className="animate-pulse">Processing...</span>
                        ) : (
                            <>
                                <span>Checkout</span>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    )
}
