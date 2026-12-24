
import "./Recent.css";

import continueWatchingImage from "../../assets/images/recently-watched/continue-watching.jpg";
import moviesImage from "../../assets/images/recently-watched/movies.jpg";
import entertainmentImage from "../../assets/images/recently-watched/entertainment.jpg";
import documentariesImage from "../../assets/images/recently-watched/documentaries.jpg";
import seriesImage from "../../assets/images/recently-watched/series (1).jpg";
import liveTvImage from "../../assets/images/recently-watched/live-tv.jpg";

const recentItems = [
  { id: 1, image: continueWatchingImage },
  { id: 2, image: moviesImage },
  { id: 3, image: entertainmentImage },
  { id: 4, image: documentariesImage },
  { id: 5, image: seriesImage },
  { id: 6, image: liveTvImage },
];

function Recent() {
  return (
    <section className="recent">
      <div className="recent__heading">
        <h2 className="header">Recently Watched</h2>
        <span className="span">View all</span>
      </div>

      <div className="recent__list">
        {recentItems.map((item) => (
          <article className="recent__card" key={item.id}>
            <img
              src={item.image}
              alt={item.title}
              className="recent__image"
            />
{/*
            <div className="recent__details">
              <h3>{item.title}</h3>
            </div> */}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Recent;
