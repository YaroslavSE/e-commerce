import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "../lib/axios";
import ReviewSection from "../components/ReviewSection";
import { useUserStore } from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";
const ProductPage = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    const { user } = useUserStore();
    const { addToCart } = useCartStore();
    const handleAddToCart = () => {
        if (!user) {
            toast.error("Please login to add products to cart", { id: "login" });
            return;
        } else {
            // add to cart
            addToCart(product);
        }
    };

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`/products/${id}`);
                setProduct(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (!product) return <div>Product not found</div>;

    return (
        <div className="max-w-6xl mx-auto px-4 py-10">
            <div className="grid md:grid-cols-2 gap-10">

                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full rounded-lg"
                />

                <div>
                    <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

                    <p className="text-gray-400 mb-4">
                        {product.description}
                    </p>

                    <p className="text-2xl text-emerald-400 mb-6">
                        ${product.price}
                    </p>

                    <button className="bg-emerald-600 px-6 py-3 rounded-lg"
                        onClick={handleAddToCart}
                    >
                        Add to cart
                    </button>
                </div>
            </div>

            <div className="mt-12">
                <ReviewSection productId={product._id} user={user} />
            </div>
        </div>
    );
};

export default ProductPage;