import { useEffect, useState } from "react";
import axios from "../lib/axios";

const ReviewSection = ({ productId, user }) => {
	const [reviews, setReviews] = useState([]);
	const [comment, setComment] = useState("");
	const [rating, setRating] = useState(5);
	
	useEffect(() => {
		const fetchReviews = async () => {
			const { data } = await axios.get(`/reviews/${productId}`);
			setReviews(data);
		};
		fetchReviews();
	}, [productId]);

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			await axios.post(`/reviews/${productId}`, { rating, comment });
			const { data } = await axios.get(`/reviews/${productId}`);
			setReviews(data);
			setComment("");
		}
		catch (error) {
			console.error(error);
		}
	};

	return (
		<div className="mt-10">
			<h2 className="text-xl font-bold mb-4">Reviews</h2>

			{user && (
				<form onSubmit={handleSubmit} className="mb-6 ">
					<select
						value={rating}
						onChange={(e) => setRating(e.target.value)}
						className="mb-2 text-black p-2 rounded bg-gray-200"
					>
						{[1, 2, 3, 4, 5].map(num => (
							<option key={num} value={num}>{num} ★</option>
						))}
					</select>

					<textarea
						value={comment}
						onChange={(e) => setComment(e.target.value)}
						placeholder="Write your review..."
						className="w-full p-2 rounded bg-gray-800"
					/>

					<button className="mt-2 bg-emerald-600 px-4 py-2 rounded">
						Submit
					</button>
				</form>
			)}

			{reviews.map((review) => (
				<div key={review._id} className="mb-4 p-3 bg-gray-800 rounded">
					<div className="font-semibold">{review.user?.name}</div>
					<div>{"★".repeat(review.rating)}</div>
					<p>{review.comment}</p>
				</div>
			))}
		</div>
	);
};

export default ReviewSection;