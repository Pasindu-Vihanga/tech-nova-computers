import { useState } from "react";
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react";
import { ChevronUpDownIcon, CheckIcon, PhotoIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import { AiOutlineProduct } from "react-icons/ai";
import { toast } from "react-hot-toast";
import axios from "axios";

const categories = [
    { value: "cpu", label: "CPU" },
    { value: "graphic-cards", label: "Graphic Cards" },
    { value: "motherboards", label: "MotherBoards" },
    { value: "power-supplies", label: "Power Supplies" },
    { value: "ram", label: "Ram Cards" },
    { value: "storage", label: "Storage Devices" },
    { value: "cooling", label: "Cooling Solutions" },
    { value: "cases", label: "Computer Cases" },
    { value: "peripherals", label: "Mouse and Keyboards" },
    { value: "speakers", label: "Speakers" },
    { value: "accessories", label: "Accessories" },
    { value: "monitors", label: "Monitors" },
    { value: "computers", label: "Computers" },
    { value: "laptops", label: "Laptops" },
    { value: "cables", label: "Cables" },
    { value: "others", label: "Others" },
];

const inputClass = "w-full h-11 border border-gray-200 rounded-xl px-4 text-sm text-gray-800 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:bg-white transition-all placeholder-gray-400";
const labelClass = "block text-sm font-medium text-gray-600 mb-1";

export default function AdminAddProductPage() {
    const navigate = useNavigate();
    const [productID, setProductID] = useState("");
    const [name, setName] = useState("");
    const [altNames, setAltNames] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [labelPrice, setLabelPrice] = useState("");
    const [images, setImages] = useState([]);
    const [category, setCategory] = useState("");
    const [model, setModel] = useState("");
    const [brand, setBrand] = useState("");
    const [stock, setStock] = useState("");
    const [isAvailable, setIsAvailable] = useState(true);

    const [imageUrl, setImageUrl] = useState("");

    // Add entered image URL to the images array
    function handleAddImage() {
        if (imageUrl.trim() !== "") {
            setImages(prev => [...prev, imageUrl.trim()]);
            setImageUrl(""); // Clear input after adding
        }
    }

    async function addProduct() {
        const token = localStorage.getItem("token");
        if (!token) {
            toast.error("You must be logged in to add a product.");
            navigate("/products");
            return;
        }

        if (!productID || !name || !description || !price || !category) {
            toast.error("Please fill in all required fields.");
            return;
        }

        try {
            const altNamesArray = altNames.split(",").map(name => name.trim()).filter(name => name !== "");
            await axios.post(import.meta.env.VITE_BACKEND_URL + "/products/", {
                productID : productID,
                name : name,
                altNames : altNamesArray,
                description : description,
                price : price,
                labelPrice : labelPrice,
                images : images,
                category : category,
                model : model,
                brand : brand,
                stock : stock,
                isAvailable : isAvailable
            }, {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            toast.success("Product added successfully.");
            navigate("/admin/products");

        } catch (error) {
            toast.error("Failed to add product.");
        }
    }

    function handleImageUpload(e) {
        const files = Array.from(e.target.files);
        const urls = files.map(file => URL.createObjectURL(file));
        setImages(prev => [...prev, ...urls]);
    }

    function removeImage(index) {
        setImages(prev => prev.filter((_, i) => i !== index));
    }

    function handleSubmit(e) {
        e.preventDefault();
        console.log({ productID, name, altNames, description, price, labelPrice, images, category, model, brand, stock, isAvailable });
    }

    return (
        <div className="w-full min-h-full bg-gray-50 flex justify-center items-start py-10 px-6 overflow-y-auto">
            <div className="w-full max-w-2xl">

                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                        <AiOutlineProduct className="w-8 h-8 text-cyan-500" />
                        <span>Add New Product</span>
                    </h1>
                    <p className="text-sm text-gray-400 mt-2">
                        Fill in the details to add a new product to the store
                    </p>
                </div>
                    
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                    {/* Card — Basic Info */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col gap-4">
                        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Basic Information</h2>

                        {/* Product ID */}
                        <div>
                            <label className={labelClass}>Product ID</label>
                            <input value={productID} onChange={e => setProductID(e.target.value)}
                                placeholder="e.g. TN-001" className={inputClass} />
                            <p className="text-xs text-gray-400 text-right mt-1">Provide a unique product ID</p>
                        </div>

                        {/* Product Name */}
                        <div>
                            <label className={labelClass}>Product Name</label>
                            <input value={name} onChange={e => setName(e.target.value)}
                                placeholder="e.g. Intel Core i9-13900K" className={inputClass} />
                        </div>

                        {/* Alternative Names */}
                        <div>
                            <label className={labelClass}>Alternative Names</label>
                            <input value={altNames} onChange={e => setAltNames(e.target.value)}
                                placeholder="e.g. i9, Core i9, 13900K" className={inputClass} />
                            <p className="text-xs text-gray-400 text-right mt-1">Separate multiple names with commas</p>
                        </div>

                        {/* Description */}
                        <div>
                            <label className={labelClass}>Description</label>
                            <textarea value={description} onChange={e => setDescription(e.target.value)}
                                placeholder="Product description..." rows={4}
                                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:bg-white transition-all placeholder-gray-400 resize-none" />
                        </div>
                    </div>

                    {/* Card — Pricing */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col gap-4">
                        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Pricing</h2>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass}>Price (LKR)</label>
                                <input type="number" value={price} onChange={e => setPrice(e.target.value)}
                                    placeholder="0.00" className={inputClass} />
                            </div>
                            <div>
                                <label className={labelClass}>Label Price (LKR)</label>
                                <input type="number" value={labelPrice} onChange={e => setLabelPrice(e.target.value)}
                                    placeholder="0.00" className={inputClass} />
                                <p className="text-xs text-gray-400 mt-1">Original price before discount</p>
                            </div>
                        </div>
                    </div>

                    {/* Card — Product Details */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col gap-4">
                        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Product Details</h2>

                        {/* Category */}
                        <div>
                            <label className={labelClass}>Category</label>
                            <Listbox value={category} onChange={setCategory}>
                                <div className="relative">
                                    <ListboxButton className="w-full h-11 border border-gray-200 rounded-xl px-4 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-cyan-400 flex items-center justify-between text-left transition-all">
                                        <span className={category ? "text-gray-800" : "text-gray-400"}>
                                            {category ? categories.find(c => c.value === category)?.label : "Select a category"}
                                        </span>
                                        <ChevronUpDownIcon className="w-4 h-4 text-gray-400" />
                                    </ListboxButton>
                                    <ListboxOptions className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-56 overflow-y-auto focus:outline-none">
                                        {categories.map((cat) => (
                                            <ListboxOption key={cat.value} value={cat.value}
                                                className={({ active }) =>
                                                    `flex items-center justify-between px-4 py-2.5 cursor-pointer text-sm ${active ? "bg-cyan-50 text-cyan-700" : "text-gray-700"}`
                                                }>
                                                {({ selected }) => (
                                                    <>
                                                        <span className={selected ? "font-medium" : ""}>{cat.label}</span>
                                                        {selected && <CheckIcon className="w-4 h-4 text-cyan-500" />}
                                                    </>
                                                )}
                                            </ListboxOption>
                                        ))}
                                    </ListboxOptions>
                                </div>
                            </Listbox>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass}>Brand</label>
                                <input value={brand} onChange={e => setBrand(e.target.value)}
                                    placeholder="e.g. Intel, AMD" className={inputClass} />
                            </div>
                            <div>
                                <label className={labelClass}>Model</label>
                                <input value={model} onChange={e => setModel(e.target.value)}
                                    placeholder="e.g. i9-13900K" className={inputClass} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass}>Stock</label>
                                <input type="number" value={stock} onChange={e => setStock(e.target.value)}
                                    placeholder="0" className={inputClass} />
                            </div>
                            <div>
                                <label className={labelClass}>Availability</label>
                                <div className="flex items-center gap-3 h-11">
                                    <button type="button" onClick={() => setIsAvailable(true)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${isAvailable ? "bg-green-500 text-white" : "bg-gray-100 text-gray-500"}`}>
                                        Available
                                    </button>
                                    <button type="button" onClick={() => setIsAvailable(false)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${!isAvailable ? "bg-red-500 text-white" : "bg-gray-100 text-gray-500"}`}>
                                        Unavailable
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card — Images */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col gap-4">
                        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Product Images</h2>

                        {/* Image previews */}
                        {images.length > 0 && (
                            <div className="flex flex-wrap gap-3">
                                {images.map((img, i) => (
                                    <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden border border-gray-200">
                                        <img src={img} alt="" className="w-full h-full object-cover" />
                                        <button type="button" onClick={() => removeImage(i)}
                                            className="absolute top-1 right-1 bg-black/50 rounded-full p-0.5 text-white hover:bg-red-500 transition-colors">
                                            <XMarkIcon className="w-3 h-3" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Upload area */}
                        {/*<label className="w-full border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-cyan-400 hover:bg-cyan-50 transition-all">
                            <PhotoIcon className="w-8 h-8 text-gray-400" />
                            <span className="text-sm text-gray-500">Click to upload images</span>
                            <span className="text-xs text-gray-400">PNG, JPG, WEBP</span>
                            <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
                        </label>*/}

                        {/* Image URL input and Add button */}
                        <div className="flex gap-2">
                            <input 
                                type="text"
                                value={imageUrl} 
                                onChange={e => setImageUrl(e.target.value)}
                                placeholder="Paste image URL here (e.g. https://...)" 
                                className={inputClass} 
                            />
                            <button 
                                type="button" 
                                onClick={handleAddImage}
                                className="px-5 bg-cyan-500 hover:bg-cyan-400 text-white rounded-xl text-sm font-semibold transition-all"
                            >
                                Add
                            </button>
                        </div>

                    </div>

                    {/* Submit */}
                    <div className="flex gap-3 pb-10">
                        <button type="button"
                            onClick={() => navigate("/admin/products")}
                            className="flex-1 h-11 border border-red-200 rounded-xl text-sm text-red-500 hover:bg-red-50 hover:border-red-400 transition-all">
                            Cancel
                        </button>
                        <button onClick={addProduct}
                            className="flex-1 h-11 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold rounded-xl text-sm transition-all shadow-md hover:shadow-cyan-300/50">
                            Add Product
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}
