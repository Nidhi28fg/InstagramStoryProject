import { useState } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";

export default function Like() {
    const [isLiked, setIsLiked] = useState(false);

    return (
        <button onClick={() => setIsLiked(!isLiked)} className="focus:outline-none">
            {isLiked ? (
                <FaHeart className="text-red-500 fill-red-500 animate-[pulse-heart_0.3s_ease-in-out]" size={24} />
            ) : (
                <FaRegHeart size={24} />
            )}
        </button>
    )
}