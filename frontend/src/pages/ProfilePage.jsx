import { useEffect, useState } from "react";
import axios from "../lib/axios";

const ProfilePage = () => {
	const [orders, setOrders] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchOrders = async () => {
			try {
				const { data } = await axios.get("/payments/my");
				setOrders(data);
			} catch (error) {
				console.error("Error fetching orders:", error);
			} finally {
				setLoading(false);
			}
		};

		fetchOrders();
	}, []);

	if (loading) return <div>Loading...</div>;

	return (
		<div className="max-w-5xl mx-auto p-6">
			<h1 className="text-2xl font-bold mb-6">My Orders</h1>

			{orders.length === 0 ? (
				<p>No orders yet.</p>
			) : (
				<div className="space-y-4">
					{orders.map((order) => (
						<div
							key={order._id}
							className="bg-gray-800 p-4 rounded-lg shadow"
						>
							<div className="flex justify-between mb-2">
								<span className="font-semibold">
									Order #{order._id.slice(-6)}
								</span>
								<span className="text-sm text-gray-400">
									{new Date(order.createdAt).toLocaleDateString()}
								</span>
							</div>

							<p>Total: ${order.totalAmount.toFixed(2)}</p>
							<p>Status: {order.status}</p>

							<div className="mt-2">
								{order.products.map((item) => (
									<div key={item._id} className="text-sm text-gray-300">
										{item.product?.name} × {item.quantity}
									</div>
								))}
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default ProfilePage;