import { useState } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";

export default function Like({ isLiked, toggleLike, likesCount }) {
    return (
        <>
            <button onClick={toggleLike} className="focus:outline-none cursor-pointer">
                {isLiked ? <FaHeart className="text-red-500 fill-red-500 animate-[pulse_0.3s_ease-in-out]" size={24} /> :
                    <FaRegHeart size={24} />
                }
            </button>
            {/* {likesCount > 0 ? <span className="text-sm font-semibold">{likesCount}</span> : ''} */}
        </>
    )
};