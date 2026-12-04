import { Component } from "react";
import { Col, Modal, Nav } from "react-bootstrap";
import Poster from "./Poster";
import CommentArea from "./CommentArea";
import MovieDetails from "./MovieDetails";
import MovieTrailer from "./MovieTrailer";

class SingleMovie extends Component {
  state = {
    showModal: false,
    activeTab: "recensioni",
  };

  handleOpen = () =>
    this.setState({ showModal: true, activeTab: "recensioni" });

  handleClose = () => this.setState({ showModal: false });

  handleTabChange = (tab) => this.setState({ activeTab: tab });

  render() {
    const { movie } = this.props;
    const { showModal, activeTab } = this.state;

    return (
      <>
        {/* Colonna della griglia contenente la locandina cliccabile */}
        <Col>
          <div className="cursor-pointer" onClick={this.handleOpen}>
            <Poster src={movie.Poster} alt={movie.Title} />
          </div>
        </Col>

        {/* Modale con titolo del film e contenuto suddiviso in 3 schede */}
        <Modal
          show={showModal}
          onHide={this.handleClose}
          centered
          size="lg"
          contentClassName="bg-dark text-light border-secondary"
        >
          <Modal.Header
            closeButton
            closeVariant="white"
            className="border-0 pb-0"
          >
            <Modal.Title className="fs-4 fw-bold">
              {movie.Title} ({movie.Year})
            </Modal.Title>
          </Modal.Header>

          <Modal.Body>
            {/* Barra di navigazione con i 3 bottoni per cambiare sezione */}
            <Nav className="netflix-tabs mb-3">
              <Nav.Item>
                <Nav.Link
                  as="button"
                  type="button"
                  active={activeTab === "recensioni"}
                  onClick={() => this.handleTabChange("recensioni")}
                >
                  Recensioni
                </Nav.Link>
              </Nav.Item>

              <Nav.Item>
                <Nav.Link
                  as="button"
                  type="button"
                  active={activeTab === "dettagli"}
                  onClick={() => this.handleTabChange("dettagli")}
                >
                  Dettagli
                </Nav.Link>
              </Nav.Item>

              <Nav.Item>
                <Nav.Link
                  as="button"
                  type="button"
                  active={activeTab === "trailer"}
                  onClick={() => this.handleTabChange("trailer")}
                >
                  Trailer
                </Nav.Link>
              </Nav.Item>
            </Nav>

            {/* Render condizionale: mostra solo il componente corrispondente alla tab attiva */}
            {activeTab === "recensioni" && (
              <CommentArea elementId={movie.imdbID} />
            )}

            {activeTab === "dettagli" && (
              <MovieDetails
                movie={movie}
                isFavorite={this.props.isFavorite}
                onToggleFavorite={this.props.onToggleFavorite}
              />
            )}

            {activeTab === "trailer" && (
              <MovieTrailer
                title={movie.Title}
                year={movie.Year}
                poster={movie.Poster}
              />
            )}
          </Modal.Body>
        </Modal>
      </>
    );
  }
}

export default SingleMovie;