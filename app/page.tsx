'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Product, CartItem } from '@/types'
import Link from 'next/link'
import CheckoutModal, { CheckoutFormData } from '@/components/CheckoutModal'
import Receipt from '@/components/Receipt'
import QRISModal from '@/components/QRISModal'

export default function Home() {
    const [products, setProducts] = useState<Product[]>([])
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
    const [cart, setCart] = useState<CartItem[]>([])
    const [loading, setLoading] = useState(true)
    const [checkoutLoading, setCheckoutLoading] = useState(false)
    const [activeCategory, setActiveCategory] = useState('All')
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
    const [promoCode, setPromoCode] = useState('')
    const [promoApplied, setPromoApplied] = useState(false)
    const [showCheckoutModal, setShowCheckoutModal] = useState(false)
    const [showReceipt, setShowReceipt] = useState(false)
    const [showQRIS, setShowQRIS] = useState(false)
    const [qrCodeUrl, setQrCodeUrl] = useState<string>('')
    const [qrLoading, setQrLoading] = useState(false)
    const [transactionData, setTransactionData] = useState<any>(null)

    // Curated high-quality images mapping
    const getProductImage = (productName: string, dbImage: string | null) => {
        const name = productName.toLowerCase().trim()

        // Mapping keywords to high-quality curated images
        const mapping: Record<string, string> = {
            'signature cafe latte': 'https://images.unsplash.com/photo-1541167760496-1629559ed597?w=600&h=600&fit=crop',
            'caramel macchiato': 'https://images.unsplash.com/photo-1485808191679-5f8c7c860695?w=600&h=600&fit=crop',
            'espresso double': 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&h=600&fit=crop',
            'espresso': 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&h=600&fit=crop',
            'classic cappuccino': 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&h=600&fit=crop',
            'cappuccino': 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&h=600&fit=crop',
            'cold brew reserve': 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&h=600&fit=crop',
            'cold brew': 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&h=600&fit=crop',
            'latte': 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600&h=600&fit=crop',
            'matcha': 'https://images.unsplash.com/photo-1515810266739-e4d6935267e8?w=600&h=600&fit=crop',
            'chocolate frappe': 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=600&fit=crop',
            'strawberry': 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&h=600&fit=crop',
            'lemon tea': 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=600&fit=crop',
            'croissant': 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=600&fit=crop',
            'chocolate cake': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=600&fit=crop',
            'cheesecake': 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&h=600&fit=crop',
            'burger': 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=600&fit=crop',
            'fries': 'https://images.unsplash.com/photo-1630384031162-439f6a147c23?w=600&h=600&fit=crop',
            'french fries': 'https://images.unsplash.com/photo-1630384031162-439f6a147c23?w=600&h=600&fit=crop',
        }

        // Attempt to find a match in curated images first
        // Exact or start match first
        for (const key in mapping) {
            if (name === key || name.startsWith(key)) {
                return mapping[key]
            }
        }

        // fallback to partial match
        for (const key in mapping) {
            if (name.includes(key)) {
                return mapping[key]
            }
        }

        // Default fallbacks
        return dbImage || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop'
    }

    useEffect(() => {
        fetch('/api/products')
            .then((res) => res.json())
            .then((data) => {
                const productsWithImages = data.map((product: Product) => ({
                    ...product,
                    image: getProductImage(product.name, product.image)
                }))
                setProducts(productsWithImages)
                setFilteredProducts(productsWithImages)
                setLoading(false)
            })
            .catch((err: any) => {
                console.error(err)
                setLoading(false)
            })
    }, [])

    useEffect(() => {
        let result = products

        if (activeCategory !== 'All') {
            result = result.filter(p => p.category === activeCategory)
        }

        if (searchQuery) {
            result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
        }

        setFilteredProducts(result)
    }, [activeCategory, searchQuery, products])

    const addToCart = (product: Product) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.id === product.id)
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                )
            }
            return [...prev, { ...product, quantity: 1 }]
        })
        // Show quick animation feedback
        setSelectedProduct(product)
        setTimeout(() => setSelectedProduct(null), 300)
    }

    const removeFromCart = (productId: number) => {
        setCart((prev) => prev.filter((item) => item.id !== productId))
    }

    const updateQuantity = (productId: number, delta: number) => {
        setCart((prev) =>
            prev.map((item) => {
                if (item.id === productId) {
                    const newQty = item.quantity + delta
                    return newQty > 0 ? { ...item, quantity: newQty } : item
                }
                return item
            })
        )
    }

    const clearCart = () => setCart([])

    const applyPromo = () => {
        if (promoCode.toLowerCase() === 'morning10') {
            setPromoApplied(true)
        }
    }

    const handleCheckout = () => {
        // Open checkout modal instead of direct checkout
        setShowCheckoutModal(true)
    }

    const handleCheckoutSubmit = async (formData: CheckoutFormData) => {
        setCheckoutLoading(true)
        const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
        const tax = subtotal * 0.1
        const discount = promoApplied ? subtotal * 0.1 : 0
        const total = subtotal + tax - discount

        try {
            const res = await fetch('/api/transactions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    total,
                    customerName: formData.customerName,
                    tableNumber: formData.tableNumber,
                    floor: formData.floor,
                    paymentMethod: formData.paymentMethod,
                    notes: formData.notes,
                    items: cart.map((item) => ({
                        productId: item.id,
                        name: item.name,
                        quantity: item.quantity,
                        price: item.price
                    }))
                }),
            })

            if (res.ok) {
                const transaction = await res.json()

                // Prepare transaction data
                setTransactionData({
                    id: transaction.id,
                    customerName: formData.customerName,
                    tableNumber: formData.tableNumber,
                    floor: formData.floor,
                    paymentMethod: formData.paymentMethod,
                    notes: formData.notes,
                    paidAmount: formData.paidAmount,
                    change: formData.change,
                    items: cart,
                    subtotal,
                    tax,
                    discount,
                    total,
                    createdAt: transaction.date || new Date().toISOString()
                })

                // Close checkout modal
                setShowCheckoutModal(false)

                // Show QRIS modal if payment method is QRIS, otherwise show receipt directly
                if (formData.paymentMethod === 'QRIS') {
                    setShowQRIS(true)
                    setQrLoading(true)

                    // Generate QRIS QR Code via Midtrans
                    try {
                        const qrisRes = await fetch('/api/midtrans/qris', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                orderId: `ORDER-${transaction.id}-${Date.now()}`,
                                grossAmount: total,
                                customerName: formData.customerName
                            })
                        })

                        if (qrisRes.ok) {
                            const qrisData = await qrisRes.json()
                            setQrCodeUrl(qrisData.qrCodeUrl || qrisData.redirectUrl)
                        } else {
                            console.error('Failed to generate QRIS')
                            alert('⚠️ Gagal generate QR Code. Silakan coba lagi.')
                        }
                    } catch (error) {
                        console.error('QRIS generation error:', error)
                        alert('⚠️ Gagal generate QR Code. Silakan coba lagi.')
                    } finally {
                        setQrLoading(false)
                    }
                } else {
                    setShowReceipt(true)
                    // Clear cart for non-QRIS payments
                    clearCart()
                    setPromoApplied(false)
                    setPromoCode('')
                }
            } else {
                alert('❌ Transaksi gagal. Silakan coba lagi.')
            }
        } catch (error) {
            console.error(error)
            alert('⚠️ Terjadi kesalahan. Periksa koneksi internet Anda.')
        } finally {
            setCheckoutLoading(false)
        }
    }

    const handleQRISPaymentConfirm = () => {
        // Close QRIS modal and show receipt
        setShowQRIS(false)
        setShowReceipt(true)

        // Clear cart after QRIS payment confirmed
        clearCart()
        setPromoApplied(false)
        setPromoCode('')
    }

    const handleQRISClose = () => {
        // If user cancels QRIS payment, just close the modal
        // Transaction is already created, but payment not confirmed
        setShowQRIS(false)
        setTransactionData(null)
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const tax = subtotal * 0.1
    const discount = promoApplied ? subtotal * 0.1 : 0
    const total = subtotal + tax - discount
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

    const categories = [
        { id: 'All', name: 'Semua Menu', icon: '☕', color: 'from-amber-500 to-orange-500' },
        { id: 'Coffee', name: 'Kopi', icon: '🫘', color: 'from-amber-700 to-orange-700' },
        { id: 'Non-Coffee', name: 'Non-Kopi', icon: '🍵', color: 'from-emerald-500 to-teal-500' },
        { id: 'Food', name: 'Makanan', icon: '🥐', color: 'from-rose-500 to-pink-500' },
    ]

    const getCategoryIcon = (category: string) => {
        switch (category) {
            case 'Coffee': return '🫘'
            case 'Non-Coffee': return '🍵'
            case 'Food': return '🥐'
            default: return '✨'
        }
    }

    const getCategoryColor = (category: string) => {
        switch (category) {
            case 'Coffee': return 'from-amber-600 to-orange-600'
            case 'Non-Coffee': return 'from-emerald-600 to-teal-600'
            case 'Food': return 'from-rose-600 to-pink-600'
            default: return 'from-purple-600 to-indigo-600'
        }
    }

    return (
        <div className="flex h-screen bg-gradient-to-br from-stone-50 to-amber-50/30 overflow-hidden font-sans">
            {/* Animated background elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
            </div>

            {/* Sidebar Navigation - Glassmorphism */}
            <div className="w-24 bg-white/80 backdrop-blur-xl border-r border-white/30 flex flex-col items-center py-8 gap-8 z-20 shadow-2xl shadow-amber-900/5">
                <div className="relative group">
                    <div className="absolute -inset-2 bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl blur opacity-40 group-hover:opacity-60 transition duration-300"></div>
                    <div className="relative w-14 h-14 bg-gradient-to-br from-amber-600 to-orange-600 rounded-2xl flex items-center justify-center text-white font-serif font-black text-3xl shadow-xl shadow-amber-600/30 transform group-hover:scale-105 transition duration-300">
                        C
                    </div>
                </div>

                <nav className="flex flex-col gap-4 w-full px-3">
                    <Link href="/" className="group relative w-full flex justify-center">
                        <div className="absolute inset-0 bg-gradient-to-r from-amber-100 to-orange-100 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100"></div>
                        <div className="p-3.5 text-amber-800 relative z-10 group-hover:text-amber-900 transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
                            </svg>
                        </div>
                    </Link>

                    <Link href="/history" className="group relative w-full flex justify-center">
                        <div className="absolute inset-0 bg-gradient-to-r from-amber-100 to-orange-100 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100"></div>
                        <div className="p-3.5 text-amber-400 group-hover:text-amber-700 relative z-10 transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                    </Link>
                </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 bg-transparent overflow-hidden">
                {/* Header - Glassmorphism */}
                <header className="px-10 py-6 flex justify-between items-center sticky top-0 z-10 bg-white/70 backdrop-blur-xl border-b border-white/30 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div>
                            <h1 className="text-4xl font-serif font-black bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent tracking-tight">
                                Kezot Cafe
                            </h1>
                            <p className="text-amber-600 text-sm font-medium mt-1 flex items-center gap-2">
                                <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                                Setiap transaksi berarti
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Search Bar */}
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-amber-200 to-orange-200 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                            <input
                                type="text"
                                placeholder="Cari kopi, makanan, atau minuman..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="relative w-96 pl-12 pr-4 py-3.5 bg-white/90 backdrop-blur-sm rounded-2xl border border-white/50 focus:border-amber-300 focus:ring-4 focus:ring-amber-200/50 text-sm transition-all outline-none text-amber-900 placeholder-amber-400 shadow-lg"
                            />
                            <svg className="w-5 h-5 text-amber-400 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-amber-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                            </svg>
                        </div>

                        {/* User Profile */}
                        <button className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                            <div className="relative w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                                <span className="text-lg">👤</span>
                            </div>
                        </button>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto px-10 py-8 custom-scrollbar">
                    <div className="max-w-[1600px] mx-auto">
                        {/* Hero Banner */}
                        <div className="relative mb-10 rounded-3xl overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-r from-amber-900/90 to-orange-900/90 mix-blend-multiply"></div>
                            <img
                                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1600&h=300&fit=crop"
                                alt="Coffee shop"
                                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 flex items-center justify-between px-10">
                                <div>
                                    <h2 className="text-3xl font-serif font-bold text-white mb-2">Kopi Segar, Suasana Hangat ☕</h2>
                                    <p className="text-amber-100 text-lg">Mulai hari Anda dengan racikan khas kami</p>
                                </div>
                                <div className="bg-white/20 backdrop-blur-md rounded-2xl px-6 py-3 border border-white/30">
                                    <span className="text-white font-medium">Promo Hari Ini</span>
                                    <span className="ml-2 text-2xl font-bold text-white">DISKON 20%</span>
                                </div>
                            </div>
                        </div>

                        {/* Categories - Modern Cards */}
                        <div className="flex gap-4 mb-10 overflow-x-auto pb-2 no-scrollbar">
                            {categories.map(cat => (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveCategory(cat.id)}
                                    className={`relative flex items-center gap-3 px-6 py-4 rounded-2xl text-sm font-bold transition-all duration-500 whitespace-nowrap group overflow-hidden ${activeCategory === cat.id
                                        ? 'bg-gradient-to-r ' + cat.color + ' text-white shadow-xl scale-105'
                                        : 'bg-white/80 backdrop-blur-sm text-amber-700 hover:bg-white border border-white/30'
                                        }`}
                                >
                                    <span className="relative z-10 text-2xl">{cat.icon}</span>
                                    <span className="relative z-10">{cat.name}</span>
                                    {activeCategory === cat.id && (
                                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                                    )}
                                </button>
                            ))}
                        </div>

                        {/* Product Grid */}
                        {loading ? (
                            <div className="flex flex-col items-center justify-center h-96">
                                <div className="relative">
                                    <div className="w-20 h-20 border-4 border-amber-200 border-t-amber-600 rounded-full animate-spin"></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-3xl animate-bounce">☕</span>
                                    </div>
                                </div>
                                <p className="text-amber-600 font-medium mt-6 animate-pulse">Menyiapkan menu terbaik untuk Anda...</p>
                            </div>
                        ) : (
                            <>
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-xl font-serif font-bold text-amber-900">
                                        {filteredProducts.length} Menu Tersedia
                                    </h3>
                                    <div className="flex items-center gap-2 text-sm text-amber-600">
                                        <span>✨ Segar setiap hari</span>
                                        <span className="w-1 h-1 bg-amber-400 rounded-full"></span>
                                        <span>🌱 Biji kopi berkualitas</span>
                                    </div>
                                </div>

                                {/* Product List */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {filteredProducts.map((product) => (
                                        <div
                                            key={product.id}
                                            className={`group relative bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-white/50 hover:border-amber-200/50 ${selectedProduct?.id === product.id ? 'scale-105 ring-4 ring-amber-400/50' : ''
                                                }`}
                                        >
                                            {/* Category Badge */}
                                            <div className="absolute top-4 left-4 z-10">
                                                <span className={`px-3 py-1.5 bg-gradient-to-r ${getCategoryColor(product.category)} text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1`}>
                                                    <span>{getCategoryIcon(product.category)}</span>
                                                    <span>{product.category}</span>
                                                </span>
                                            </div>

                                            {/* Image Container */}
                                            <div className="relative h-56 overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50">
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10"></div>
                                                <img
                                                    src={product.image || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop'}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                    onError={(e) => {
                                                        const target = e.target as HTMLImageElement;
                                                        if (!target.src.includes('placeholder')) {
                                                            target.src = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop';
                                                        }
                                                    }}
                                                />
                                                {/* Quick Add Overlay */}
                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                                                    <button
                                                        onClick={() => addToCart(product)}
                                                        className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 bg-white text-amber-900 px-4 py-2 rounded-full font-semibold text-sm shadow-xl hover:shadow-2xl hover:bg-amber-50 hover:scale-110 flex items-center gap-1.5"
                                                    >
                                                        <span className="text-base">➕</span>
                                                        <span>Tambah ke Pesanan</span>
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="p-5">
                                                <div className="mb-3">
                                                    <h3 className="font-serif font-bold text-lg text-amber-900 group-hover:text-amber-700 transition-colors mb-1 line-clamp-1">
                                                        {product.name}
                                                    </h3>
                                                    <p className="text-xs text-amber-600 line-clamp-2 min-h-[2.5rem]">
                                                        {product.description || 'Dibuat segar dengan bahan premium'}
                                                    </p>
                                                </div>

                                                {/* Price - Full width, no flex */}
                                                <div className="mb-3">
                                                    <span className="text-2xl font-black text-amber-900 block">
                                                        Rp {product.price?.toLocaleString('id-ID')}
                                                    </span>
                                                </div>

                                                {/* Rating & Quick Info */}
                                                <div className="flex items-center justify-between pt-3 border-t border-amber-100">
                                                    <div className="flex items-center gap-2">
                                                        <div className="flex text-yellow-400 text-sm">
                                                            {'★'.repeat(4)}{'☆'.repeat(1)}
                                                        </div>
                                                        <span className="text-xs text-amber-600">(124)</span>
                                                    </div>
                                                    <button
                                                        onClick={() => addToCart(product)}
                                                        className="text-sm font-medium text-amber-700 hover:text-amber-900 flex items-center gap-1 group/btn"
                                                    >
                                                        <span className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center group-hover/btn:bg-amber-200 transition-colors">
                                                            <span className="text-lg transform group-hover/btn:rotate-90 transition-transform">+</span>
                                                        </span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </main>
            </div>

            {/* Cart Sidebar - Glassmorphism with premium look */}
            <div className="w-[480px] h-full flex-shrink-0 z-30 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50/95 via-white/95 to-orange-50/95 backdrop-blur-2xl shadow-2xl border-l border-white/50"></div>
                <div className="relative h-full flex flex-col overflow-y-auto custom-scrollbar">
                    {/* Cart Header */}
                    <div className="px-8 py-8 border-b border-amber-100/50">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-serif font-bold bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent">
                                    Pesanan Anda
                                </h2>
                                <p className="text-sm text-amber-600 mt-1 flex items-center gap-2">
                                    <span className="inline-block w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                                    {itemCount} {itemCount === 1 ? 'item' : 'item'} • Meja 5
                                </p>
                            </div>
                            <button
                                onClick={clearCart}
                                disabled={cart.length === 0}
                                className="p-3 text-amber-400 hover:text-rose-500 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                🗑️
                            </button>
                        </div>
                    </div>

                    {/* Cart Items */}
                    <div className="flex-1 overflow-y-auto px-6 py-4 custom-scrollbar">
                        {cart.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-center">
                                <div className="w-32 h-32 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mb-6">
                                    <span className="text-5xl animate-bounce">☕</span>
                                </div>
                                <h3 className="text-xl font-serif font-bold text-amber-800 mb-2">Keranjang Anda kosong</h3>
                                <p className="text-amber-600 mb-6 max-w-xs">Tambahkan menu lezat dari daftar kami untuk memulai!</p>
                                <div className="text-4xl animate-pulse">👇</div>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {cart.map((item) => (
                                    <div
                                        key={item.id}
                                        className="group relative bg-white/60 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/80 transition-all duration-300 border border-transparent hover:border-amber-200/50"
                                    >
                                        <div className="flex gap-4">
                                            {/* Product Image */}
                                            <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 shadow-md">
                                                <img
                                                    src={item.image || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=100&h=100&fit=crop'}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>

                                            {/* Product Details */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-start mb-1">
                                                    <h4 className="font-serif font-bold text-amber-900 truncate">
                                                        {item.name}
                                                    </h4>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="text-amber-300 hover:text-rose-500 transition-colors"
                                                    >
                                                        ✕
                                                    </button>
                                                </div>

                                                <p className="text-xs text-amber-600 mb-2">
                                                    Rp {item.price?.toLocaleString('id-ID')} per item
                                                </p>

                                                {/* Quantity Controls */}
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center bg-amber-50 rounded-full p-1">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, -1)}
                                                            className="w-7 h-7 rounded-full bg-white text-amber-700 hover:bg-amber-100 transition-colors flex items-center justify-center shadow-sm"
                                                        >
                                                            -
                                                        </button>
                                                        <span className="w-8 text-center font-semibold text-amber-900">
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, 1)}
                                                            className="w-7 h-7 rounded-full bg-white text-amber-700 hover:bg-amber-100 transition-colors flex items-center justify-center shadow-sm"
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                    <span className="font-bold text-amber-900">
                                                        Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Promo Code */}
                    {cart.length > 0 && (
                        <div className="px-8 py-4 border-t border-amber-100/50">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Kode promo"
                                    value={promoCode}
                                    onChange={(e) => setPromoCode(e.target.value)}
                                    className="flex-1 px-4 py-2.5 bg-white/60 backdrop-blur-sm rounded-xl border border-amber-200/50 focus:border-amber-400 outline-none text-sm text-amber-900 placeholder-amber-400"
                                />
                                <button
                                    onClick={applyPromo}
                                    className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-medium text-sm hover:shadow-lg hover:scale-105 transition-all duration-300"
                                >
                                    Pakai
                                </button>
                            </div>
                            {promoApplied && (
                                <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1">
                                    <span>✓</span> Promo berhasil! Diskon 10%
                                </p>
                            )}
                        </div>
                    )}

                    {/* Order Summary */}
                    {cart.length > 0 && (
                        <div className="px-8 py-6 bg-gradient-to-br from-amber-50/80 to-orange-50/80 backdrop-blur-sm border-t border-amber-100/50">
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-sm">
                                    <span className="text-amber-600">Subtotal</span>
                                    <span className="font-medium text-amber-900">Rp {subtotal.toLocaleString('id-ID')}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-amber-600">Pajak (10%)</span>
                                    <span className="font-medium text-amber-900">Rp {tax.toLocaleString('id-ID')}</span>
                                </div>
                                {promoApplied && (
                                    <div className="flex justify-between text-sm text-emerald-600">
                                        <span>Diskon</span>
                                        <span>-Rp {discount.toLocaleString('id-ID')}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-lg font-bold pt-3 border-t border-amber-200/50">
                                    <span className="text-amber-900">Total</span>
                                    <span className="bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent">
                                        Rp {total.toLocaleString('id-ID')}
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={handleCheckout}
                                disabled={checkoutLoading}
                                className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-3"
                            >
                                {checkoutLoading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        <span>Memproses...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>✅</span>
                                        <span>Selesaikan Pesanan</span>
                                        <span className="text-amber-200">•</span>
                                        <span className="text-amber-200">Rp {total.toLocaleString('id-ID')}</span>
                                    </>
                                )}
                            </button>

                            <p className="text-xs text-amber-500 text-center mt-4">
                                Dengan menyelesaikan pesanan ini, Anda menyetujui Syarat & Ketentuan kami
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Checkout Modal */}
            <CheckoutModal
                isOpen={showCheckoutModal}
                onClose={() => setShowCheckoutModal(false)}
                onSubmit={handleCheckoutSubmit}
                total={total}
                loading={checkoutLoading}
            />

            {/* QRIS Modal */}
            {transactionData && (
                <QRISModal
                    isOpen={showQRIS}
                    onClose={handleQRISClose}
                    onConfirmPayment={handleQRISPaymentConfirm}
                    total={transactionData.total}
                    transactionId={transactionData.id}
                    qrCodeUrl={qrCodeUrl}
                    loading={qrLoading}
                />
            )}

            {/* Receipt Modal */}
            {transactionData && (
                <Receipt
                    isOpen={showReceipt}
                    onClose={() => {
                        setShowReceipt(false)
                        setTransactionData(null)
                    }}
                    transactionData={transactionData}
                />
            )}
        </div>
    )
}