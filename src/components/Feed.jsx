import { BsThreeDots } from "react-icons/bs";
import Like from "./Like";
import { FaRegComment } from "react-icons/fa";
import { TbLocation } from "react-icons/tb";
import { FaRegBookmark } from "react-icons/fa";

export default function Feed({ feed, isLiked, toggleLike, likesCount }) {

  console.log(feed);
  return (
    <div className="p-4 flex flex-col gap-5">

      {feed.map(post => (
        <>
          <header className="w-full py-2 flex justify-between items-center z-40 text-black pointer-events-none">
            <div className="flex w-full items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img src={post.avatarUrl} alt="" className="w-8 h-8 rounded-full border border-black/20 object-cover" />
                <span className="text-sm font-semibold">{post.user}</span>
              </div>
              <div>
                <span className="text-sm text-black/70"><BsThreeDots className="text-lg text-black" /></span>
              </div>
            </div>

          </header>
          <div key={post.id} className=" flex flex-col rounded-lg bg-gray-200 animate-[pulse-slow_1.5s_infinite_ease-in-out]">
            {post.imageUrl.map((image, i) => {
              return <>
                <img key={i} src={image} alt="" className="w-full h-full object-cover" />

                <div className="py-4 flex justify-between">
                  <div className="flex items-center gap-5">
                    <Like isLiked={isLiked} toggleLike={toggleLike} likesCount={likesCount} />
                    <FaRegComment size={24} />
                    <TbLocation className="text-black rotate-2" size={28} />

                  </div>
                  <FaRegBookmark size={24} />

                </div>
                {likesCount > 0 ? <span className="px-1 text-sm font-semibold">{likesCount} likes</span> : ''}
              </>
            })}

          </div>


        </>
      ))}
    </div>
  );
}
