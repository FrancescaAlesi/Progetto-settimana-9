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
        <Col>
          <div className="cursor-pointer" onClick={this.handleOpen}>
            <Poster src={movie.Poster} alt={movie.Title} />
          </div>
        </Col>

        <Modal
          show={this.state.showModal}
          onHide={this.handleClose}
          centered
          contentClassName="bg-dark text-light border-secondary"
        >
          <Modal.Header
            closeButton
            closeVariant="white"
            className="border-secondary"
          >
            <Modal.Title className="fs-5">
              {movie.Title} ({movie.Year})
            </Modal.Title>
          </Modal.Header>

          <Modal.Body>
            {/* Barra di navigazione con i 3 bottoni */}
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

            {/* Contenuto dinamico in base al bottone scelto */}
            {activeTab === "recensioni" && (
              <CommentArea elementId={movie.imdbID} />
            )}

            {activeTab === "dettagli" && <MovieDetails imdbID={movie.imdbID} />}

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