import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
	{
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		products: [
			{
				product: {
					type: mongoose.Schema.Types.ObjectId,
					ref: "Product",
					required: true,
				},
				quantity: {
					type: Number,
					required: true,
					min: 1,
				},
				price: {
					type: Number,
					required: true,
					min: 0,
				},
			},
		],
		totalAmount: {
			type: Number,
			required: true,
			min: 0,
		},
		status:{
			type: String,
			enum: ["processing", "accepted", "rejected", "shipped", "delivered"],
			default: "processing",
		},
		statusHistory: [
        {
            status: String,
            changedAt: {
                type: Date,
                default: Date.now,
            },
        },
    	],

		payment: {
        	method: {
            	type: String,
            	enum: ["card", "cash_on_delivery"],
            	required: true,
        	},
        	status: {
            	type: String,
            	enum: ["pending", "paid", "failed"],
            	default: "pending",
        	},
    	},

		contact:{
			name: {
				type: String, 
				required: true
			},
			email: {
				type: String, 
				required: true
			},
			phone: {
				type: String, 
				required: true},
		},
		delivery: {
			city: {
				type: String,
				required: true
			},
			address: {
				type: String,
				required: true
			},
			comment: String,
		},
		appliedCoupon: {
        	type: mongoose.Schema.Types.ObjectId,
        	ref: "Coupon",
    	},
	},
	{ timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;
