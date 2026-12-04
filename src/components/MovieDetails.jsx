import { Component } from "react";
import { Badge } from "react-bootstrap";
import { omdbUrl, checkOmdb } from "../config";
import Loading from "./Loading";
import ErrorAlert from "./ErrorAlert";

class MovieDetails extends Component {
  state = {
    details: null,
    isLoading: false,
    errore: null,
  };

  componentDidMount() {
    this.fetchDetails();
  }

  componentWillUnmount() {
    this.controller?.abort();
  }

  fetchDetails = async () => {
    this.controller = new AbortController();
    const { signal } = this.controller;
    this.setState({ isLoading: true, errore: null });

    try {
      const response = await fetch(
        omdbUrl({ i: this.props.imdbID, plot: "full" }),
        { signal },
      );
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await checkOmdb(await response.json());
      this.setState({ details: data });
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
    const { details, isLoading, errore } = this.state;

    if (isLoading) return <Loading />;
    if (errore) return <ErrorAlert messaggio={errore} />;
    if (!details) return null;

    return (
      <div className="small">
        <div className="d-flex flex-wrap gap-2 mb-3">
          {details.imdbRating && details.imdbRating !== "N/A" && (
            <Badge bg="warning" text="dark">
              IMDb: {details.imdbRating}/10
            </Badge>
          )}
          {details.Runtime && details.Runtime !== "N/A" && (
            <Badge bg="secondary">{details.Runtime}</Badge>
          )}
          {details.Rated && details.Rated !== "N/A" && (
            <Badge bg="dark" className="border border-secondary">
              {details.Rated}
            </Badge>
          )}
        </div>

        <p className="text-light mb-3">{details.Plot}</p>

        <p className="mb-1 text-secondary">
          <strong className="text-light">Genere:</strong> {details.Genre}
        </p>
        <p className="mb-1 text-secondary">
          <strong className="text-light">Regia:</strong> {details.Director}
        </p>
        <p className="mb-0 text-secondary">
          <strong className="text-light">Cast:</strong> {details.Actors}
        </p>
      </div>
    );
  }
}

export default MovieDetails;
