import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { verifyToken, getTokenFromHeader } from '@/lib/jwt'

export async function GET(request: Request) {
  try {
    // Verify token
    const token = getTokenFromHeader(request.headers.get('Authorization'))
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const payload = verifyToken(token)
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
    }

    // Admin gets all orders, users get their own
    const orders = payload.role === 'admin'
      ? await db.orders.getAll()
      : await db.orders.getByUserId(payload.userId)

    return NextResponse.json(orders)
  } catch (error) {
    console.error('Get orders error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    // Verify token
    const token = getTokenFromHeader(request.headers.get('Authorization'))
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const payload = verifyToken(token)
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
    }

    const body = await request.json()
    const { shipping_name, shipping_address, shipping_phone, items } = body

    // Validate required fields
    if (!shipping_name || !shipping_address || !shipping_phone || !items || items.length === 0) {
      return NextResponse.json(
        { error: 'Shipping details and items are required' },
        { status: 400 }
      )
    }

    // Calculate total
    let total = 0
    const orderItems = []

    for (const item of items) {
      const product = await db.products.findById(item.product_id)
      if (!product) {
        return NextResponse.json(
          { error: `Product ${item.product_id} not found` },
          { status: 400 }
        )
      }

      const itemTotal = product.price * item.quantity
      total += itemTotal

      orderItems.push({
        product_id: item.product_id,
        quantity: item.quantity,
        price: product.price,
      })
    }

    // Create order
    const order = await db.orders.create({
      user_id: payload.userId,
      total,
      shipping_name,
      shipping_address,
      shipping_phone,
      items: orderItems,
    })

    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error('Create order error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
