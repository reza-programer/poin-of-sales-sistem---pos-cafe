'use client'

import { Transaction } from '@/types'
import { useState, useEffect } from 'react'

export default function TransactionHistory() {
    const [transactions, setTransactions] = useState<Transaction[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch('/api/transactions')
            .then((res) => res.json())
            .then((data) => {
                setTransactions(data)
                setLoading(false)
            })
            .catch((err) => {
                console.error(err)
                setLoading(false)
            })
    }, [])

    if (loading) return <div className="p-8 text-center text-gray-500">Loading history...</div>

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-gray-100 dark:border-zinc-800 overflow-hidden">
            <div className="p-6 border-b border-gray-100 dark:border-zinc-800">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">Recent Transactions</h2>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-zinc-800/50 text-gray-500 dark:text-gray-400 font-medium text-sm">
                        <tr>
                            <th className="p-4 pl-6">ID</th>
                            <th className="p-4">Date</th>
                            <th className="p-4">Items</th>
                            <th className="p-4 pr-6 text-right">Total</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-zinc-800">
                        {transactions.map((tx) => (
                            <tr key={tx.id} className="hover:bg-gray-50 dark:hover:bg-zinc-800/30 transition-colors">
                                <td className="p-4 pl-6 font-mono text-sm text-indigo-600 dark:text-indigo-400">#{tx.id}</td>
                                <td className="p-4 text-sm text-gray-600 dark:text-gray-300">
                                    {new Date(tx.date).toLocaleDateString()} {new Date(tx.date).toLocaleTimeString()}
                                </td>
                                <td className="p-4 text-sm text-gray-600 dark:text-gray-300">
                                    <div className="flex flex-col gap-1">
                                        {tx.items.map((item) => (
                                            <span key={item.id}>
                                                {item.quantity}x {item.product.name}
                                            </span>
                                        ))}
                                    </div>
                                </td>
                                <td className="p-4 pr-6 text-right font-bold text-gray-900 dark:text-white">
                                    Rp {(tx.total).toLocaleString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {transactions.length === 0 && (
                    <div className="p-12 text-center text-gray-400">
                        No transactions found
                    </div>
                )}
            </div>
        </div>
    )
}
