
import "./Recent.css";

const recentItems = [
  {
    id: 1,
    title: "Continue Watching",
    category: "Recently played",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
  },
  {
    id: 2,
    title: "Explore Movies",
    category: "Discover something new",
    image:
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1",
  },
  {
    id: 3,
    title: "Your Entertainment",
    category: "Recommended for you",
    image:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c",
  },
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
