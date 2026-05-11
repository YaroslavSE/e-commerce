import Review from "../models/review.model.js";
import Order from "../models/order.model.js";



export const getProductReviews = async (req, res) => {
	try {
		const reviews = await Review.find({ product: req.params.productId })
			.populate("user", "name")
			.sort({ createdAt: -1 });

		res.json(reviews);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};



export const createReview = async (req, res) => {
	try {
		const { rating, comment } = req.body;
		console.log(req.user);
		// Проверка rating
		if (!rating || rating < 1 || rating > 5) {
			return res.status(400).json({ message: "Invalid rating" });
		}

		// Проверка — оставлял ли уже отзыв
		const existingReview = await Review.findOne({
			user: req.user._id,
			product: req.params.productId,
		});

		if (existingReview) {
			return res.status(400).json({ message: "You already reviewed this product" });
		}

		// (Опционально) Проверка что пользователь покупал товар
		const hasBought = await Order.findOne({
			user: req.user._id,
			"products.product": req.params.productId,
			status: "accepted",
		});

		if (!hasBought) {
			return res.status(403).json({ message: "You can review only purchased products" });
		}

		const review = await Review.create({
			user: req.user._id,
			product: req.params.productId,
			rating,
			comment,
		});

		res.status(201).json(review);

	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};