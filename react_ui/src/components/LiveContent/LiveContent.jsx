
import "./LiveContent.css";

const liveItems = [
  {
    id: 1,
    title: "Live TV",
    category: "Watch live channels",
    image:
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1",
  },
  {
    id: 2,
    title: "Movies",
    category: "Latest releases",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
  },
  {
    id: 3,
    title: "Documentaries",
    category: "Discover more",
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26",
  },
  {
    id: 4,
    title: "Sports",
    category: "Live sports and highlights",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211",
  },
];

function LiveContent() {
  return (
    <section className="live-content">
      <div className="live-content__heading">
        <h2>Live & On-Demand</h2>
        <span>Explore all</span>
      </div>

      <div className="live-content__list">
        {liveItems.map((item) => (
          <article className="live-content__card" key={item.id}>
            <img
              src={item.image}
              alt=""
              className="live-content__image"
            />

            <div className="live-content__details">
              <h3>{item.title}</h3>
              <p>{item.category}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default LiveContent;
