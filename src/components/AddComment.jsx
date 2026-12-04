import { Component } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { COMMENTS_URL, authHeaders } from "../config";

class AddComment extends Component {
  state = {
    comment: "",
    rate: "1",
    isSent: false,
    errore: null,
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    this.setState({ errore: null, isSent: false });

    const nuovaRecensione = {
      comment: this.state.comment,
      rate: this.state.rate,
      elementId: this.props.elementId,
    };

    try {
      const response = await fetch(COMMENTS_URL, {
        method: "POST",
        headers: {
          ...authHeaders(),
          "Content-Type": "application/json",
        },
        body: JSON.stringify(nuovaRecensione),
      });

      if (!response.ok) {
        throw new Error("Errore durante l'invio della recensione");
      }

      this.setState({
        comment: "",
        rate: "1",
        isSent: true,
      });

      this.props.onCommentChange();
    } catch (err) {
      this.setState({ errore: err.message });
    }
  };

  render() {
    return (
      <Form onSubmit={this.handleSubmit} className="mb-3">
        {/* Campo di testo per la recensione */}
        <Form.Group className="mb-3">
          <Form.Label>Recensione</Form.Label>
          <Form.Control
            type="text"
            placeholder="Inserisci qui il testo"
            className="bg-dark text-light border-secondary"
            value={this.state.comment}
            onChange={(e) => this.setState({ comment: e.target.value })}
            required
          />
        </Form.Group>

        {/* Selettore numerico per la valutazione da 1 a 5 */}
        <Form.Group className="mb-3">
          <Form.Label>Valutazione</Form.Label>
          <Form.Select
            className="bg-dark text-light border-secondary"
            value={this.state.rate}
            onChange={(e) => this.setState({ rate: e.target.value })}
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </Form.Select>
        </Form.Group>

        {/* Pulsante di invio */}
        <Button variant="primary" type="submit">
          Invia
        </Button>

        {/* Messaggio verde di avvenuto invio */}
        {this.state.isSent && (
          <Alert variant="success" className="mt-3 mb-0">
            Recensione inviata!
          </Alert>
        )}

        {/* Eventuale messaggio di errore */}
        {this.state.errore && (
          <Alert variant="danger" className="mt-3 mb-0">
            {this.state.errore}
          </Alert>
        )}
      </Form>
    );
  }
}

export default AddComment;