import { Component } from "react";
import { Navbar, Nav, Form, Container } from "react-bootstrap";
import { BsBellFill, BsPersonFill } from 'react-icons/bs';

class Navigation extends Component {
  state = {
    searchText: "",
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.props.onSearch(this.state.searchText);
  };

  handleReset = () => {
    this.setState({ searchText: "" });
    this.props.onSearch("");
  };

  render() {
    return (
      <Navbar expand="lg" variant="dark" className="px-4 py-2 netflix-navbar">
        <Container fluid className="px-0">
          {/* Logo Netflix */}
          <Navbar.Brand href="#home" onClick={this.handleReset}>
            <img
              src="/netflix_logo.png"
              alt="Netflix Logo"
              className="netflix-logo"
            />
          </Navbar.Brand>

          {/* Pulsante hamburger */}
          <Navbar.Toggle aria-controls="netflix-navbar" />

          <Navbar.Collapse id="netflix-navbar">
            {/* Link */}
            <Nav className="me-auto">
              <Nav.Link href="#home" onClick={this.handleReset}>
                Home
              </Nav.Link>

              <Nav.Link href="#tv-shows" className="active fw-bold">
                Tv Shows
              </Nav.Link>

              <Nav.Link href="#movies">Movies</Nav.Link>

              <Nav.Link href="#recently-added">Recently Added</Nav.Link>

              <Nav.Link href="#my-list">My List</Nav.Link>
            </Nav>

            {/* Campo di ricerca, etichetta KIDS e icone */}
            <div className="d-flex align-items-center gap-3 text-light">
              <Form onSubmit={this.handleSubmit}>
                <Form.Control
                  type="search"
                  placeholder="Cerca e premi invio"
                  size="sm"
                  className="bg-dark text-light border-secondary netflix-search"
                  value={this.state.searchText}
                  onChange={(e) =>
                    this.setState({ searchText: e.target.value })
                  }
                />
              </Form>
              <span className="small fw-bold">KIDS</span>
              <BsBellFill className="cursor-pointer" />
              <BsPersonFill size={20} className="cursor-pointer" />
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    );
  }
}

export default Navigation; 