export interface Product {
    id: number
    name: string
    price: number
    category: string
    description?: string
    image: string | null
}

export interface CartItem extends Product {
    quantity: number
}

export interface Transaction {
    id: number
    total: number
    date: string
    items: TransactionItem[]
}

export interface TransactionItem {
    id: number
    productId: number
    quantity: number
    price: number
    product: Product
}
