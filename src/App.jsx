import { useEffect, useState } from 'react';
import Header from './components/Header';
import StoriesList from './components/StoriesList';
import Feed from './components/Feed';
import StoryViewer from './components/StoryViewer';

function App() {
  const [stories, setStories] = useState([]);
  const [feed, setFeed] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);

  useEffect(() => {
    fetch('/stories.json')
      .then(res => res.json())
      .then(data => setStories(data))
      .catch(err => console.error('Error fetching stories:', err));
  }, []);

  useEffect(() => {
    fetch('/feed.json')
      .then(res => res.json())
      .then(data => setFeed(data))
      .catch(err => console.error('Error fetching stories:', err));
  }, []);

  const openStory = (index) => setCurrentIndex(index);
  const toggleLike = () => setIsLiked(!isLiked);



  useEffect(() => {
    if (isLiked) {
      setLikesCount(prev => prev + 1);
    } else if (!isLiked && likesCount > 0) {
      setLikesCount(prev => prev - 1);
    }
  }, [isLiked])





  const closeViewer = () => setCurrentIndex(-1);

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-black">
      <div className="w-full h-[100dvh] max-w-[420px] bg-white relative overflow-hidden shadow-2xl md:h-[850px] md:max-h-[95vh] md:rounded-[40px] md:border-8 md:border-stone-900 mx-auto flex flex-col">

        <div className="flex-1 w-full flex flex-col bg-gray-50 overflow-y-auto">
          <Header />
          <StoriesList stories={stories} openStory={openStory} />
          <Feed feed={feed} isLiked={isLiked} toggleLike={toggleLike} likesCount={likesCount} />
        </div>

        {currentIndex >= 0 && (
          <StoryViewer
            stories={stories}
            initialIndex={currentIndex}
            onClose={closeViewer}
          />
        )}
      </div>
    </div>
  )
}

export default App;

