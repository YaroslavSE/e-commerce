import { useEffect, useState } from "react";
import axios from "../lib/axios";
import { Bell } from "lucide-react";

const NotificationDropdown = () => {
	const [notifications, setNotifications] = useState([]);
	const [open, setOpen] = useState(false);

	useEffect(() => {
		const fetchNotifications = async () => {
			try {
				const { data } = await axios.get("/notifications");
				setNotifications(data);
			} catch (error) {
				console.log(error);
			}
		};

		fetchNotifications();
	}, []);

	return (
		<div className="relative">
			<button
				onClick={() => setOpen(!open)}
				className="text-gray-300 hover:text-emerald-400"
			>
				<Bell size={20} />
			</button>

			{open && (
				<div className="absolute right-0 mt-2 w-80 bg-gray-800 rounded shadow-lg z-50">
					{notifications.length === 0 ? (
						<div className="p-3 text-gray-400">
							No notifications
						</div>
					) : (
						notifications.map((n) => (
							<div
								key={n._id}
								className={`p-3 border-b border-gray-700 ${
									n.isRead ? "opacity-60" : ""
								}`}
							>
								{n.message}
							</div>
						))
					)}
				</div>
			)}
		</div>
	);
};

export default NotificationDropdown;