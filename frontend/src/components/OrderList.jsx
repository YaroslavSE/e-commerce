import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import { useEffect, useState } from "react";
import { useOrderStore } from "../stores/useOrderStore";
import OrderDetailsModal from "./OrderDetailsModal.jsx";

const OrderList = () => {
	const { orders, fetchOrders } = useOrderStore();
	const [open, setOpen] = useState(false);
	const [orderId, setOrderId] = useState(null);

	useEffect(() => {
		fetchOrders();
	}, [fetchOrders]);

	const openOrder = (id) => {
		setOrderId(id);
		setOpen(true);
	};

	return (
		<>
			<motion.div
				className='bg-gray-800 shadow-lg rounded-lg overflow-hidden max-w-4xl mx-auto'
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
			>
				<table className='min-w-full divide-y divide-gray-700'>
					<thead className='bg-gray-700'>
						<tr>
							<th className='px-6 py-3 text-left text-xs text-gray-300'>Customer</th>
							<th className='px-6 py-3 text-left text-xs text-gray-300'>Date</th>
							<th className='px-6 py-3 text-left text-xs text-gray-300'>Total</th>
							<th className='px-6 py-3 text-left text-xs text-gray-300'>Status</th>
							<th className='px-6 py-3 text-left text-xs text-gray-300'>Actions</th>
						</tr>
					</thead>

					<tbody className='divide-y divide-gray-700'>
						{orders.map((order) => (
							<tr key={order._id} className='hover:bg-gray-700'>
								<td className='px-6 py-4 text-white'>
									{order.customerName ?? order.user?.name}
								</td>
								<td className='px-6 py-4 text-gray-300'>
									{new Date(order.createdAt).toLocaleDateString()}
								</td>
								<td className='px-6 py-4 text-gray-300'>
									${Number(order.total ?? order.totalAmount ?? 0).toFixed(2)}
								</td>
								<td className='px-6 py-4'>
									<span className='px-2 py-1 rounded bg-gray-600 text-sm'>
										{order.status}
									</span>
								</td>
								<td className='px-6 py-4'>
									<button
										onClick={() => openOrder(order._id)}
										className='text-emerald-400 hover:text-emerald-300'
									>
										<Eye />
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</motion.div>

			{open && (
				<OrderDetailsModal
					orderId={orderId}
					onClose={() => setOpen(false)}
				/>
			)}
		</>
	);
};

export default OrderList;
