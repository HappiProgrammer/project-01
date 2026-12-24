import "./LiveContent.css";
import sportsImage from "../../assets/images/netflix.jpg";

const liveItems = [
  "Live TV",
  "Movies",
  "Sports",
  "News",
  "Music",
  "Documentaries",
  "Kids",
  "Comedy",
  "Drama",
  "Action",
  "Lifestyle",
  "Education",
  "Discover",
];

function LiveContent() {
  return (
    <section className="live-content">
      <div className="live-content__heading">
        <h2>Live & On-Demand</h2>
        <span>Explore all</span>
      </div>

      <div className="live-content__list">
        {liveItems.map((item, index) => (
          <article className="live-content__card" key={item}>
            <div className="live-content__placeholder">
              {item}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default LiveContent;
