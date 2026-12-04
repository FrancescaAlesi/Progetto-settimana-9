import { Component } from "react";
import { Container } from "react-bootstrap";
import Navigation from "./Navigation";
import GenresToolbar from "../GenresToolbar";

class Header extends Component {
  render() {
    return (
      <header>
        <Navigation onSearch={this.props.onSearch} />

        <Container fluid className="px-4 pt-3">
          <GenresToolbar titolo="TV Shows" />
        </Container>
      </header>
    );
  }
}

export default Header;