
import "./LiveContent.css";

import netflixImage from "../../assets/images/live-on-and-demand/netflix.jpg";
import youtubeImage from "../../assets/images/live-on-and-demand/youtube.jpg";
import canalImage from "../../assets/images/live-on-and-demand/canal+.jpg";
import primeImage from "../../assets/images/live-on-and-demand/prime.jpg";
import mtnImage from "../../assets/images/live-on-and-demand/mtn.jpg";
import dstvImage from "../../assets/images/live-on-and-demand/dstv.jpg";
import deezerImage from "../../assets/images/live-on-and-demand/deezer.jpg";
import spotifyImage from "../../assets/images/live-on-and-demand/spotify.jpg";
import vodImage from "../../assets/images/live-on-and-demand/vod.jpg";
import uefaImage from "../../assets/images/live-on-and-demand/uefa.jpg";
import newsImage from "../../assets/images/live-on-and-demand/news.jpg";
import redbullImage from "../../assets/images/live-on-and-demand/redbull.jpg";

const liveItems = [
  { id: 1, name: "Netflix", image: netflixImage },
  { id: 2, name: "YouTube", image: youtubeImage },
  { id: 3, name: "Canal+", image: canalImage },
  { id: 4, name: "Prime Video", image: primeImage },
  { id: 5, name: "MTN", image: mtnImage },
  { id: 6, name: "DStv", image: dstvImage },
  { id: 7, name: "Deezer", image: deezerImage },
  { id: 8, name: "Spotify", image: spotifyImage },
  { id: 9, name: "VOD", image: vodImage },
  { id: 10, name: "UEFA", image: uefaImage },
  { id: 11, name: "News", image: newsImage },
  { id: 12, name: "Red Bull", image: redbullImage },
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
              alt={item.name}
              className="live-content__image"
            />
          </article>
        ))}
      </div>
    </section>
  );
}

export default LiveContent;
