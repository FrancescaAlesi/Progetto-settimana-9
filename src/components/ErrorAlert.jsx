import { Component } from "react";
import { Alert } from "react-bootstrap";

class ErrorAlert extends Component {
  render() {
    return (
      <Alert variant="danger" className="my-2">
        {this.props.messaggio}
      </Alert>
    );
  }
}

export default ErrorAlert;