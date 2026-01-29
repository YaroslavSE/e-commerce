import { useEffect } from "react";
import { useOrderStore } from "../stores/useOrderStore";

const OrderDetailsModal = ({ orderId, onClose }) => {
	const { selectedOrder, fetchOrderById, updateOrderStatus } = useOrderStore();

	useEffect(() => {
		fetchOrderById(orderId);
	}, [orderId, fetchOrderById]);

	if (!selectedOrder) return null;

	return (
		<div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50'>
			<div className='bg-gray-800 p-6 rounded-lg w-full max-w-lg'>
				<h2 className='text-xl text-white mb-4'>Order details</h2>

				<p className='text-gray-300'>Customer: {selectedOrder.user.name}</p>
				<p className='text-gray-300'>Email: {selectedOrder.user.email}</p>
				<p className='text-gray-300'>Total: ${Number(selectedOrder.total ?? selectedOrder.totalAmount ?? 0).toFixed(2)}</p>

				<div className='mt-4'>
					<h3 className='text-white mb-2'>Items:</h3>
					{selectedOrder.products?.map((item) => (
						<p key={item.product._id} className='text-gray-300'>
							{item.product?.name} × {item.quantity}
						</p>
					))}
				</div>

				<div className='flex gap-2 mt-6'>
					<button
						onClick={() => updateOrderStatus(orderId, "accepted")}
						className='bg-emerald-600 px-3 py-1 rounded'
					>
						Accept
					</button>
					<button
						onClick={() => updateOrderStatus(orderId, "rejected")}
						className='bg-red-600 px-3 py-1 rounded'
					>
						Reject
					</button>
					<button
						onClick={onClose}
						className='ml-auto text-gray-400'
					>
						Close
					</button>
				</div>
			</div>
		</div>
	);
};

export default OrderDetailsModal;
