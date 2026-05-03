import { CiCirclePlus } from "react-icons/ci";

export default function StoriesList({ stories, openStory }) {
  return (
    <div className="flex px-4 pt-3 pb-4 gap-8 overflow-x-auto border-b border-gray-200 bg-white scrollbar-hide min-h-[140px]">
      <div className="flex flex-col items-center gap-1.5 cursor-pointer shrink-0 w-[72px]">
        <div className="w-[86px] relative h-[86px] rounded-full flex items-center justify-center">
          <img src="https://th.bing.com/th/id/OIP.QTtj0qoMZW0XVCrta4FxlgHaNK?w=187&h=333&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="nidhi" className="w-[80px] h-[80px] rounded-full border-[3px] border-white object-cover" />
          <CiCirclePlus className="absolute text-2xl bold bg-white rounded-full bottom-0 right-0 z-10" />
        </div>
        <span className="text-xs text-center w-full truncate">Your Story</span>
      </div>

      {stories.map((story, i) => (
        <div key={story.id} className="flex flex-col items-center gap-1.5 cursor-pointer shrink-0 w-[72px]" onClick={() => openStory(i)}>
          <div className="w-[86px] h-[86px] rounded-full story-gradient flex items-center justify-center">
            <img src={story.avatarUrl} alt={story.user} className="w-[80px] h-[80px] rounded-full border-[3px] border-white object-cover" />
          </div>
          <span className="text-xs text-center w-full truncate">{story.user}</span>
        </div>
      ))}
    </div>
  );
}
