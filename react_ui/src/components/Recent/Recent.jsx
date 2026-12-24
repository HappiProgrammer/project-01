
import "./Recent.css";

import continueWatchingImage from "../../assets/images/recently-watched/continue-watching.jpg";
import moviesImage from "../../assets/images/recently-watched/movies.jpg";
import entertainmentImage from "../../assets/images/recently-watched/entertainment.jpg";
import documentariesImage from "../../assets/images/recently-watched/documentaries.jpg";
import seriesImage from "../../assets/images/recently-watched/series (1).jpg";
import liveTvImage from "../../assets/images/recently-watched/live-tv.jpg";

const recentItems = [
  { id: 1, title: "Continue Watching", image: continueWatchingImage },
  { id: 2, title: "Movies", image: moviesImage },
  { id: 3, title: "Entertainment", image: entertainmentImage },
  { id: 4, title: "Documentaries", image: documentariesImage },
  { id: 5, title: "Series", image: seriesImage },
  { id: 6, title: "Live TV", image: liveTvImage },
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
              alt={item.title}
              className="recent__image"
            />

            <div className="recent__details">
              <h3>{item.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Recent;
