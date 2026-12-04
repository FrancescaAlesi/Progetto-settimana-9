import { Component } from "react";
import { Navbar, Nav, Form, Container, Badge } from "react-bootstrap";
import { BsBellFill, BsPersonFill } from "react-icons/bs";

class Navigation extends Component {
  state = {
    searchText: "",
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.props.onSearch(this.state.searchText);
  };

  handleSectionClick = (e, section) => {
    e.preventDefault();
    this.setState({ searchText: "" });
    this.props.onSelectSection(section);
  };

  render() {
    const { activeSection, myListCount } = this.props;

    return (
      <Navbar expand="lg" variant="dark" className="px-4 py-2 netflix-navbar">
        <Container fluid className="px-0">
          {/* Logo Netflix: riporta alla Home */}
          <Navbar.Brand
            href="#home"
            onClick={(e) => this.handleSectionClick(e, "home")}
          >
            <img
              src="/netflix_logo.png"
              alt="Netflix Logo"
              className="netflix-logo"
            />
          </Navbar.Brand>

          {/* Pulsante hamburger */}
          <Navbar.Toggle aria-controls="netflix-navbar" />

          <Navbar.Collapse id="netflix-navbar">
            {/* Link della navbar */}
            <Nav className="me-auto">
              <Nav.Link
                href="#home"
                active={activeSection === "home"}
                className={activeSection === "home" ? "fw-bold" : ""}
                onClick={(e) => this.handleSectionClick(e, "home")}
              >
                Home
              </Nav.Link>

              <Nav.Link
                href="#tv-shows"
                active={activeSection === "tv-shows"}
                className={activeSection === "tv-shows" ? "fw-bold" : ""}
                onClick={(e) => this.handleSectionClick(e, "tv-shows")}
              >
                Tv Shows
              </Nav.Link>

              <Nav.Link
                href="#movies"
                active={activeSection === "movies"}
                className={activeSection === "movies" ? "fw-bold" : ""}
                onClick={(e) => this.handleSectionClick(e, "movies")}
              >
                Movies
              </Nav.Link>

              <Nav.Link
                href="#recently-added"
                active={activeSection === "recently-added"}
                className={activeSection === "recently-added" ? "fw-bold" : ""}
                onClick={(e) => this.handleSectionClick(e, "recently-added")}
              >
                Recently Added
              </Nav.Link>

              <Nav.Link
                href="#my-list"
                active={activeSection === "my-list"}
                className={activeSection === "my-list" ? "fw-bold" : ""}
                onClick={(e) => this.handleSectionClick(e, "my-list")}
              >
                My List{" "}
                {myListCount > 0 && (
                  <Badge bg="danger" pill className="ms-1">
                    {myListCount}
                  </Badge>
                )}
              </Nav.Link>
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