import { NextRequest, NextResponse } from 'next/server'

const midtransClient = require('midtrans-client')

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { orderId, grossAmount, customerName } = body

        // Validate required fields
        if (!orderId || !grossAmount || !customerName) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            )
        }

        // Create Core API instance
        const core = new midtransClient.CoreApi({
            isProduction: process.env.MIDTRANS_IS_PRODUCTION === 'true',
            serverKey: process.env.MIDTRANS_SERVER_KEY,
            clientKey: process.env.MIDTRANS_CLIENT_KEY
        })

        // Prepare transaction parameters for QRIS
        const parameter = {
            payment_type: 'qris',
            transaction_details: {
                order_id: orderId,
                gross_amount: grossAmount
            },
            customer_details: {
                first_name: customerName,
                email: `${customerName.toLowerCase().replace(/\s+/g, '')}@kezotcafe.com`
            }
            // Acquirer for QRIS (default is gopay)
            // qris: {
            //     acquirer: 'gopay'
            // }
        }

        // Create transaction using Core API charge
        const transaction = await core.charge(parameter)

        // Midtrans Core API returns actions for QRIS
        // We need the 'generate-qr-code' action
        const qrisAction = transaction.actions?.find((action: any) =>
            action.name === 'generate-qr-code'
        )

        if (!qrisAction) {
            console.error('Midtrans QRIS Action Not Found:', transaction)
            return NextResponse.json(
                { error: 'QRIS not available in response' },
                { status: 500 }
            )
        }

        return NextResponse.json({
            success: true,
            transactionId: transaction.transaction_id,
            qrCodeUrl: qrisAction.url,
            // Core API doesn't return a snap token/redirectUrl like Snap API
            transactionStatus: transaction.transaction_status
        })

    } catch (error: any) {
        console.error('Midtrans QRIS Error:', error)
        return NextResponse.json(
            {
                error: 'Failed to generate QRIS',
                details: error.message
            },
            { status: 500 }
        )
    }
}
