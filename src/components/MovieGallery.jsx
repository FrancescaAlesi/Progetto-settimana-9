import { Component } from "react";
import { Row } from "react-bootstrap";
import { omdbUrl, checkOmdb } from "../config";
import SingleMovie from "./SingleMovie";
import Loading from './Loading'
import ErrorAlert from './ErrorAlert'

class MovieGallery extends Component {
  state = {
    movies: [],
    isLoading: false,
    errore: null,
  };

  componentDidMount() {
    this.fetchMovies();
  }

  componentWillUnmount() {
    this.controller?.abort();
  }

  fetchMovies = async () => {
    this.controller = new AbortController();
    const { signal } = this.controller;
    this.setState({ isLoading: true, errore: null });

    try {
      const response = await fetch(omdbUrl({ s: this.props.query }), {
        signal,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await checkOmdb(await response.json());
      this.setState({ movies: data.Search.slice(0, 6) });
    } catch (err) {
      if (err.name !== "AbortError") this.setState({ errore: err.message });
    } finally {
      if (!signal.aborted) {
        this.setState({ isLoading: false });
      }
    }
  };

  render() {
    const { movies, isLoading, errore } = this.state;

    return (
      <section className="mb-4">
        {/* Titolo della galleria */}
        <h4 className="mb-3 fw-semibold">{this.props.titolo}</h4>

        {/* Spinner di caricamento */}
        {isLoading && <Loading />}

        {/* Alert in caso di errore */}
        {errore && <ErrorAlert messaggio={errore} />}

        {/* Griglia responsive */}
        {!isLoading && !errore && (
          <Row className="row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-6 g-2">
            {movies.map((movie) => (
              <SingleMovie key={movie.imdbID} movie={movie} />
            ))}
          </Row>
        )}
      </section>
    );
  }
}

export default MovieGallery;