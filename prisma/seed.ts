const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
    // Clear existing data
    await prisma.transactionItem.deleteMany()
    await prisma.transaction.deleteMany()
    await prisma.product.deleteMany()

    const products = [
        // Coffee
        {
            name: 'Signature Cafe Latte',
            price: 28000,
            category: 'Coffee',
            image: 'https://images.unsplash.com/photo-1588483977959-badc9893d432?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Caramel Macchiato',
            price: 32000,
            category: 'Coffee',
            image: 'https://images.unsplash.com/photo-1485808191679-5f8c7c860695?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Espresso Double Shot',
            price: 22000,
            category: 'Coffee',
            image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Classic Cappuccino',
            price: 25000,
            category: 'Coffee',
            image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Cold Brew Reserve',
            price: 30000,
            category: 'Coffee',
            image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80'
        },

        // Non-Coffee
        {
            name: 'Premium Matcha Latte',
            price: 28000,
            category: 'Non-Coffee',
            image: 'https://images.unsplash.com/photo-1515810266739-e4d6935267e8?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Rich Chocolate Frappe',
            price: 35000,
            category: 'Non-Coffee',
            image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Fresh Strawberry Juice',
            price: 25000,
            category: 'Non-Coffee',
            image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Iced Lemon Tea',
            price: 18000,
            category: 'Non-Coffee',
            image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80'
        },

        // Food
        {
            name: 'Golden Croissant',
            price: 22000,
            category: 'Food',
            image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Dark Chocolate Cake',
            price: 35000,
            category: 'Food',
            image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'New York Cheesecake',
            price: 38000,
            category: 'Food',
            image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Gourmet Beef Burger',
            price: 45000,
            category: 'Food',
            image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Crispy French Fries',
            price: 20000,
            category: 'Food',
            image: 'https://images.unsplash.com/photo-1630384031162-439f6a147c23?auto=format&fit=crop&w=800&q=80'
        },
    ]

    for (const product of products) {
        await prisma.product.create({
            data: product,
        })
    }

    console.log('Seed data inserted')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
