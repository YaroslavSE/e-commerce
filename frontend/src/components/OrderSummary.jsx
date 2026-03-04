import { motion } from "framer-motion";
import { useCartStore } from "../stores/useCartStore";
import { Link } from "react-router-dom";
import { MoveRight } from "lucide-react";
import axios from "../lib/axios";
import { useState } from "react";

const OrderSummary = () => {
	const { total, subtotal, coupon, isCouponApplied, cart, clearCart } = useCartStore();

	const [contact, setContact] = useState({
		name: "",
		email: "",
		phone: "",
	});

	const [delivery, setDelivery] = useState({
		city: "",
		address: "",
		comment: "",
	});

	const [paymentMethod, setPaymentMethod] = useState("cash_on_delivery");

	const handleChange = (setter) => (e) => {
		setter(prev => ({ ...prev, [e.target.name]: e.target.value }));
	};

	const handleCheckout = async () => {
		try {
			await axios.post("/payments/", {
				products: cart,
				couponCode: coupon ? coupon.code : null,
				contact,
				delivery,
				paymentMethod, 
			});

			clearCart();
			alert("Order placed successfully!");
		} catch (error) {
			console.error("Order error:", error.message);
			alert("Failed to place order");
		}
	};

	return (
		<motion.div
			className='space-y-4 rounded-lg border border-gray-700 bg-gray-800 p-4 shadow-sm sm:p-6'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
		>
			<p className='text-xl font-semibold text-emerald-400'>Order summary</p>

			{/* CONTACT FORM */}
			<div className='space-y-3'>
				<input
					name='name'
					placeholder='Full name'
					value={contact.name}
					onChange={handleChange(setContact)}
					className='w-full rounded bg-gray-700 p-2 text-white'
				/>
				<input
					name='email'
					type='email'
					placeholder='Email'
					value={contact.email}
					onChange={handleChange(setContact)}
					className='w-full rounded bg-gray-700 p-2 text-white'
				/>
				<input
					name='phone'
					placeholder='Phone'
					value={contact.phone}
					onChange={handleChange(setContact)}
					className='w-full rounded bg-gray-700 p-2 text-white'
				/>
			</div>

			{/* DELIVERY FORM */}
			<div className='space-y-3'>
				<input
					name='city'
					placeholder='City'
					value={delivery.city}
					onChange={handleChange(setDelivery)}
					className='w-full rounded bg-gray-700 p-2 text-white'
				/>
				<input
					name='address'
					placeholder='Address'
					value={delivery.address}
					onChange={handleChange(setDelivery)}
					className='w-full rounded bg-gray-700 p-2 text-white'
				/>
				<textarea
					name='comment'
					placeholder='Comment'
					value={delivery.comment}
					onChange={handleChange(setDelivery)}
					className='w-full rounded bg-gray-700 p-2 text-white'
				/>
			</div>
			<div className="mb-4">
				<p className="font-semibold mb-2">Payment method</p>

				<label className="flex items-center gap-2">
					<input
						type="radio"
						value="cash_on_delivery"
						checked={paymentMethod === "cash_on_delivery"}
						onChange={(e) => setPaymentMethod(e.target.value)}
					/>
					Cash on delivery
				</label>

				<label className="flex items-center gap-2 mt-2">
					<input
						type="radio"
						value="card"
						checked={paymentMethod === "card"}
						onChange={(e) => setPaymentMethod(e.target.value)}
					/>
					Card
				</label>
			</div>

			{/* TOTAL */}
			<div className='space-y-2'>
				<dl className='flex justify-between'>
					<dt className='text-gray-300'>Subtotal</dt>
					<dd className='text-white'>${subtotal.toFixed(2)}</dd>
				</dl>
				<dl className='flex justify-between font-bold'>
					<dt>Total</dt>
					<dd className='text-emerald-400'>${total.toFixed(2)}</dd>
				</dl>
			</div>

			<motion.button
				className='w-full rounded-lg bg-emerald-600 py-2 text-white'
				whileHover={{ scale: 1.05 }}
				whileTap={{ scale: 0.95 }}
				onClick={handleCheckout}
			>
				Place order
			</motion.button>

			<div className='flex justify-center gap-2 text-sm'>
				<Link to='/' className='text-emerald-400 underline inline-flex items-center gap-1'>
					Continue shopping <MoveRight size={16} />
				</Link>
			</div>
		</motion.div>
	);
};

export default OrderSummary;
