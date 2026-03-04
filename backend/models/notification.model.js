import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
{
    recipient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    type: {
        type: String,
        enum: ["new_order", "order_status", "system"],
        required: true,
    },

    message: {
        type: String,
        required: true,
    },

    relatedOrder: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Order",
    },

    isRead: {
        type: Boolean,
        default: false,
    }
},
{ timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);