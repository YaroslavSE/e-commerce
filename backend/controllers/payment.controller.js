import Coupon from "../models/coupon.model.js";
import Order from "../models/order.model.js";
import User from "../models/user.model.js";
import Notification from "../models/notification.model.js";

export const updateOrderStatus = async (req, res) => {
	const { status } = req.body;

	if (!["processing", "accepted", "rejected"].includes(status)) {
		return res.status(400).json({ message: "Invalid status value" });
	}

	const order = await Order.findByIdAndUpdate(
		req.params.id,
		{ status },
		{ new: true }
	)

	res.json(order);

	await Notification.create({
		recipient: order.user,
		type: "order_status",
		message: `Your order status changed to ${status}`,
		relatedOrder: order._id,
	});
}

export const createOrder = async (req, res) => {
	try {
		const { products, couponCode, contact, delivery, paymentMethod } = req.body;

		if (!products || !products.length) {
			return res.status(400).json({ message: "No products in the order" });
		}

		let totalAmount = 0;

		const orderProducts = products.map(p => {
			totalAmount += p.price * p.quantity;

			return {
				product: p._id,
				quantity: p.quantity,
				price: p.price
			};
		});

		let coupon = null;
		if (couponCode) {
			coupon = await Coupon.findOne({
				code: couponCode,
				userId: req.user._id,
				isActive: true,
			});

			if (coupon) {
				totalAmount -= (totalAmount * coupon.discountPercentage) / 100;
				coupon.isActive = false;
				await coupon.save();
			}
		}

		const order = await Order.create({
			user: req.user._id,
			products: orderProducts,
			totalAmount,
			status: "processing",
			payment: {
				method: paymentMethod,
				status: paymentMethod === "card" ? "paid" : "pending",
			},
			contact,
			delivery,

		});

		const adminUsers = await User.find({ role: "admin" });

		for (const admin of adminUsers) {
			await Notification.create({
				recipient: admin._id,
				type: "new_order",
				message: `New order from ${req.user.name}`,
				relatedOrder: order._id,
			});
		}

		await User.findByIdAndUpdate(req.user._id, {
			$set: { cartItems: [] },
		});

		if (totalAmount >= 200) {
			await createNewCoupon(req.user._id);
		}

		res.status(201).json(order);

	} catch (error) {
		res.status(500).json({ message: error.message });
	}

};

export const getOrders = async (req, res) => {
	const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });

	res.json(
		orders.map(order => ({
			_id: order._id,
			customerName: order.user.name,
			totalAmount: order.totalAmount,
			status: order.status,
			createdAt: order.createdAt,
		}))
	)
}

export const getOrderById = async (req, res) => {
	const order = await Order.findById(req.params.id)
		.populate("user", "name email")
		.populate("products.product", "name price");
	if (!order) {
		return res.status(404).json({ message: "Order not found" });
	}
	res.json(order);
}

export const getMyOrders = async (req, res) => {
	try {
		const orders = await Order.find({ user: req.user._id })
			.sort({ createdAt: -1 })
			.populate("products.product", "name price");

		res.json(orders);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};


async function createNewCoupon(userId) {
	await Coupon.findOneAndDelete({ userId });

	const newCoupon = new Coupon({
		code: "GIFT" + Math.random().toString(36).substring(2, 8).toUpperCase(),
		discountPercentage: 10,
		expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
		userId: userId,
	});

	await newCoupon.save();

	return newCoupon;
}
