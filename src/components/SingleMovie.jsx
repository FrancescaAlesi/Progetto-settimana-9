import { Component } from "react";
import { Col, Modal } from "react-bootstrap";
import Poster from "./Poster";
import CommentArea from "./CommentArea";

class SingleMovie extends Component {
  state = {
    showModal: false,
  };

  handleOpen = () => this.setState({ showModal: true });
  handleClose = () => this.setState({ showModal: false });

  render() {
    const { movie } = this.props;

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
            {/* Serve per recuperare e inviare recensioni */}
            <CommentArea elementId={movie.imdbID} />
          </Modal.Body>
        </Modal>
      </>
    );
  }
}

export default SingleMovie;