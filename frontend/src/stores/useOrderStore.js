import { create } from "zustand";
import axios from "../lib/axios";
import axiosInstance from "../lib/axios";

export const useOrderStore = create((set) => ({
	orders: [],
	selectedOrder: null,
	isLoading: false,

	fetchOrders: async () => {
  		set({ isLoading: true });
  		try {
    		const res = await axios.get("/payments/orders");
    		set({ orders: res.data, isLoading: false });
  		} catch (error) {
    		console.error("Failed to fetch orders:", error);
    	set({ orders: [], isLoading: false }); // чтобы список не пустой при ошибке
  		}
	},

	fetchOrderById: async (id) => {
		const res = await axios.get(`/payments/orders/${id}`);
		set({ selectedOrder: res.data });
	},

	updateOrderStatus: async (id, status) => {
		const res = await axios.patch(`/payments/order/${id}/status`, { status });
		
		set((state) => ({
    		orders: state.orders.map((o) =>
      		o._id === id
        	? {
            ...o,          // старые данные сохраняем
            ...res.data,   // новые поля с сервера перезаписываем
          }
        : o
    ),
    selectedOrder: {
      ...state.selectedOrder,
      ...res.data,
    },
  }));
	},

	clearSelectedOrder: () => set({ selectedOrder: null }),
}));