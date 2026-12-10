import { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { FiTrash2 } from "react-icons/fi";

// Delete product button with confirmation modal
export default function ProductDeleteButton({ productID, setProducts }) {
    const [isOpen, setIsOpen] = useState(false);

    function handleDelete() {
        const token = localStorage.getItem("token");
        axios.delete(import.meta.env.VITE_BACKEND_URL + "/products/" + productID, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        .then(() => {
            toast.success("Product deleted successfully");
            setProducts((prev) => prev.filter((p) => p.productID !== productID));
            setIsOpen(false);
        })
        .catch((error) => {
            toast.error("Error deleting product: " + (error.response?.data?.message || "Something went wrong"));
        });
    }

    return (
        <>
            {/* Delete button (opens confirmation modal) */}
            <button
                onClick={() => setIsOpen(true)}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete Product"
            >
                <FiTrash2 className="w-4 h-4" />
            </button>

            {/* Confirmation modal */}
            {isOpen && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm text-left">
                        <h2 className="text-lg font-bold text-gray-800">Delete Product?</h2>
                        <p className="text-sm text-gray-500 mt-2">
                            Are you sure you want to delete product <span className="font-mono font-semibold text-gray-700">{productID}</span>? This action cannot be undone.
                        </p>

                        <div className="flex justify-end gap-3 mt-6">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-500 rounded-xl transition-colors"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}


/*
<button onClick={
                                    ()=> {
                                                        const token = localStorage.getItem("token");
                                                        axios.delete(import.meta.env.VITE_BACKEND_URL + "/products/" + item.productID, {
                                                            headers: {
                                                                "Authorization": `Bearer ${token}`
                                                            }
                                                        }).then(
                                                        ()=>{
                                                            toast.success("Product deleted successfully");
                                                            setProducts(products.filter(product => product.productID !== item.productID));
                                                        }
                                                        ).catch((error)=>{
                                                            toast.error("Error deleting product: " + error.response.data.message);
                                                        })
                                                    }
                                                }
                                                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Delete Product"
                                                >
                                                    <FiTrash2 className="w-4 h-4" />
                                                </button>
*/