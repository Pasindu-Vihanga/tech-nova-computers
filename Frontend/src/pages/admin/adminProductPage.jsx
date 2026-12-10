import { BiPlus } from "react-icons/bi";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { FiTrash2, FiEdit2 } from "react-icons/fi";
import { toast } from "react-hot-toast";
import ProductDeleteButton from "../../components/productDeleteButton";

export default function AdminProductPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        axios.get(import.meta.env.VITE_BACKEND_URL + "/products", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        .then((res) => {
            setProducts(res.data);
            setLoading(false);
        })
        .catch((error) => {
            console.error("Error fetching products:", error);
            setLoading(false);
        });
    }, []);

    return (
        <div className="w-full min-h-full p-8 bg-gray-50 overflow-y-auto">
            
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Products Management</h1>
                    <p className="text-sm text-gray-400 mt-1">Manage all store products, stock, and pricing</p>
                </div>
                <div className="text-sm font-medium text-gray-500 bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-sm">
                    Total Products: <span className="text-cyan-600 font-bold">{products.length}</span>
                </div>
            </div>

            {/* Table Area */}
            {loading ? (
                <div className="flex justify-center items-center h-64 text-gray-400">Loading products...</div>
            ) : products.length === 0 ? (
                <div className="flex justify-center items-center h-64 text-gray-400 bg-white rounded-2xl border border-gray-100">
                    No products found. Click the + button to add one!
                </div>
            ) : (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/80 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    <th className="py-4 px-6">Image</th>
                                    <th className="py-4 px-6">Product ID</th>
                                    <th className="py-4 px-6">Name</th>
                                    <th className="py-4 px-6">Category</th>
                                    <th className="py-4 px-6">Price</th>
                                    <th className="py-4 px-6">Stock</th>
                                    <th className="py-4 px-6">Status</th>
                                    <th className="py-4 px-6 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                                {products.map((item) => (
                                    <tr key={item.productID} className="hover:bg-gray-50/60 transition-colors">
                                        
                                        {/* Image */}
                                        <td className="py-3 px-6">
                                            {item.images && item.images.length > 0 && item.images[0].startsWith("http") ? (
                                                <img 
                                                    src={item.images[0]} 
                                                    alt={item.name} 
                                                    className="w-12 h-12 object-cover rounded-xl border border-gray-200"
                                                />
                                            ) : (
                                                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-xs text-gray-400 border border-gray-200">
                                                    No Img
                                                </div>
                                            )}
                                        </td>

                                        {/* Product ID */}
                                        <td className="py-3 px-6 font-mono font-medium text-cyan-600">
                                            {item.productID}
                                        </td>

                                        {/* Name */}
                                        <td className="py-3 px-6">
                                            <div className="font-semibold text-gray-800">{item.name}</div>
                                            {item.brand && <span className="text-xs text-gray-400">{item.brand}</span>}
                                        </td>

                                        {/* Category */}
                                        <td className="py-3 px-6">
                                            <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium uppercase tracking-wider">
                                                {item.category}
                                            </span>
                                        </td>

                                        {/* Price */}
                                        <td className="py-3 px-6 font-semibold text-gray-800">
                                            LKR {Number(item.price).toLocaleString()}
                                        </td>

                                        {/* Stock */}
                                        <td className="py-3 px-6">
                                            <span className={`font-medium ${item.stock > 0 ? "text-gray-700" : "text-red-500 font-bold"}`}>
                                                {item.stock} in stock
                                            </span>
                                        </td>

                                        {/* Status */}
                                        <td className="py-3 px-6">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                                                item.isAvailable 
                                                    ? "bg-green-50 text-green-700 border border-green-200" 
                                                    : "bg-red-50 text-red-700 border border-red-200"
                                            }`}>
                                                {item.isAvailable ? "Available" : "Unavailable"}
                                            </span>
                                        </td>

                                        {/* Actions */}
                                        <td className="py-3 px-6 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    className="p-2 text-gray-400 hover:text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors"
                                                    title="Edit Product"
                                                >
                                                    <FiEdit2 className="w-4 h-4" />
                                                </button>
                                               <ProductDeleteButton productID={item.productID} setProducts={setProducts} />
                                            </div>
                                        </td>

                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Floating Add Product Button */}
            <Link 
                to="/admin/add-product" 
                className="fixed right-8 bottom-8 w-14 h-14 flex justify-center items-center bg-cyan-500 hover:bg-cyan-400 text-white rounded-full shadow-lg hover:shadow-cyan-300/50 hover:scale-110 transition-all duration-300"
                title="Add Product"
            >
                <BiPlus className="w-6 h-6"/>
            </Link>

        </div>
    );
}