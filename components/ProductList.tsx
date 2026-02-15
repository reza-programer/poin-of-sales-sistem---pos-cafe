'use client'

import { Product } from '@/types'
import Image from 'next/image'

interface ProductListProps {
    products: Product[]
    addToCart: (product: Product) => void
}

export default function ProductList({ products, addToCart }: ProductListProps) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {products.map((product) => (
                <div
                    key={product.id}
                    className="group relative bg-white dark:bg-zinc-900 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 overflow-hidden cursor-pointer border border-gray-100 dark:border-zinc-800 flex flex-col"
                    onClick={() => addToCart(product)}
                >
                    <div className="relative h-48 w-full overflow-hidden bg-gray-100 dark:bg-zinc-800">
                        {product.image ? (
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                        ) : (
                            <div className="flex items-center justify-center h-full text-gray-300 dark:text-zinc-700">
                                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                            </div>
                        )}
                        <div className="absolute top-3 right-3 z-20">
                            <span className="bg-white/90 dark:bg-black/90 backdrop-blur-md text-xs font-bold px-3 py-1.5 rounded-full border border-gray-100 dark:border-zinc-800 shadow-sm text-gray-800 dark:text-gray-200">
                                {product.category}
                            </span>
                        </div>
                        {/* Add Button Overlay */}
                        <div className="absolute bottom-3 right-3 translate-y-10 group-hover:translate-y-0 transition-transform duration-300 z-20">
                            <button className="bg-indigo-600 text-white p-2 rounded-full shadow-lg hover:bg-indigo-700 transition-colors">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                            </button>
                        </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1 leading-tight line-clamp-2">{product.name}</h3>
                        </div>
                        <p className="text-indigo-600 dark:text-indigo-400 font-bold font-mono mt-2">
                            Rp {product.price.toLocaleString()}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    )
}
