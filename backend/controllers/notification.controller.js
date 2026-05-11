import Notification from "../models/notification.model.js";

// получить уведомления пользователя
export const getMyNotifications = async (req, res) => {
	try {
		const notifications = await Notification.find({
			recipient: req.user._id,
		})
			.sort({ createdAt: -1 })
			.limit(20);

		res.json(notifications);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// отметить как прочитанное
export const markNotificationAsRead = async (req, res) => {
	try {
		const notification = await Notification.findByIdAndUpdate(
			req.params.id,
			{ isRead: true },
			{ new: true }
		);

		res.json(notification);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};