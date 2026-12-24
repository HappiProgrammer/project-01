
import "./Recent.css";


const recentItems = [
  { id: 1, title: "Continue Watching", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba" },
  { id: 2, title: "Movies", image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1" },
  { id: 3, title: "Entertainment", image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c" },
  { id: 4, title: "Documentaries", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26" },
  { id: 5, title: "Series", image: "https://images.unsplash.com/photo-1500530855697-b586d89ee3ee" },
  { id: 6, title: "Discover", image: "https://images.unsplash.com/photo-1500534623283-312aade485b7" },
];


function Recent() {
  return (
    <section className="recent">
      <div className="recent__heading">
        <h2>Recently Watched</h2>
        <span>View all</span>
      </div>

      <div className="recent__list">
        {recentItems.map((item) => (
          <article className="recent__card" key={item.id}>
            <img
              src={item.image}
              alt=""
              className="recent__image"
            />

            <div className="recent__details">
              <h3>{item.title}</h3>
              <p>{item.category}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Recent;
