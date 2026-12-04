import { Component } from "react";
import { youtubeTrailerUrl } from "../config";
import Loading from "./Loading";
import ErrorAlert from "./ErrorAlert";

class MovieTrailer extends Component {
    state = {
    videoId: null,
    isLoading: false,
    errore: null,
  };

  componentDidMount() {
    this.fetchTrailer();
  }

  componentWillUnmount() {
    this.controller?.abort();
  }

  fetchTrailer = async () => {
    this.controller = new AbortController();
    const { signal } = this.controller;
    this.setState({ isLoading: true, errore: null });

    const { title, year } = this.props;

    try {
      const response = await fetch(
        youtubeTrailerUrl(`${title} ${year} official trailer`),
        { signal }
      );

      if (!response.ok) {
        throw new Error(`Errore YouTube API (HTTP ${response.status})`);
      }

      const data = await response.json();

      // Estrae il videoId del primo video
      if (data.items && data.items.length > 0) {
        this.setState({ videoId: data.items[0].id.videoId });
      } else {
        throw new Error("Nessun trailer trovato per questo titolo.");
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        this.setState({ errore: err.message });
      }
    } finally {
      if (!signal.aborted) {
        this.setState({ isLoading: false });
      }
    }
  };

  render() {
    const { title, year } = this.props;
    const { videoId, isLoading, errore } = this.state;

    // 1. Spinner durante il caricamento
    if (isLoading) return <Loading />;

    // 2. Messaggio di errore in caso di problemi con la chiave o la rete
    if (errore) return <ErrorAlert messaggio={errore} />;

    // 3. Evita il render se videoId non è ancora disponibile
    if (!videoId) return null;

    return (
      /* Contenitore Bootstrap responsive 16:9 per il player video dentro la modale */
      <div className="ratio ratio-16x9 rounded overflow-hidden shadow">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title={`${title} (${year}) Trailer`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
}

export default MovieTrailer;
