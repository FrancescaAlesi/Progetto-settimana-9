import { Component } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import {
  FaFacebookSquare,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

class Footer extends Component {
  render() {
    return (
      <footer className="mt-5 pt-4 pb-3 text-secondary netflix-footer">
        <Container className="netflix-footer-container">
          {/* Icone social */}
          <div className="d-flex gap-3 mb-3 fs-5">
            <FaFacebookSquare className="cursor-pointer" />
            <FaInstagram className="cursor-pointer" />
            <FaTwitter className="cursor-pointer" />
            <FaYoutube className="cursor-pointer" />
          </div>

          <Row className="row-cols-2 row-cols-md-4 g-3 small">
            {/* Prima colonna di link */}
            <Col className="d-flex flex-column gap-2">
              <a href="#audio" className="text-secondary text-decoration-none">
                Audio and Subtitles
              </a>
              <a href="#media" className="text-secondary text-decoration-none">
                Media Center
              </a>
              <a
                href="#privacy"
                className="text-secondary text-decoration-none"
              >
                Privacy
              </a>
              <a
                href="#contact"
                className="text-secondary text-decoration-none"
              >
                Contact us
              </a>
            </Col>

            {/* Seconda colonna di link */}
            <Col className="d-flex flex-column gap-2">
              <a
                href="#description"
                className="text-secondary text-decoration-none"
              >
                Audio description
              </a>
              <a
                href="#investor"
                className="text-secondary text-decoration-none"
              >
                Investor Relations
              </a>
              <a href="#legal" className="text-secondary text-decoration-none">
                Legal Notices
              </a>
            </Col>

            {/* Terza colonna di link */}
            <Col className="d-flex flex-column gap-2">
              <a href="#help" className="text-secondary text-decoration-none">
                Help Center
              </a>
              <a href="#jobs" className="text-secondary text-decoration-none">
                Jobs
              </a>
              <a href="#cookie" className="text-secondary text-decoration-none">
                Cookie Preferences
              </a>
            </Col>

            {/* Quarta colonna di link */}
            <Col className="d-flex flex-column gap-2">
              <a href="#gift" className="text-secondary text-decoration-none">
                Gift Cards
              </a>
              <a href="#terms" className="text-secondary text-decoration-none">
                Terms of Use
              </a>
              <a
                href="#corporate"
                className="text-secondary text-decoration-none"
              >
                Corporate Information
              </a>
            </Col>
          </Row>

          {/* Pulsante */}
          <div className="mt-3">
            <Button variant="outline-secondary" size="sm" className="rounded-0">
              Service Code
            </Button>
          </div>

          {/* Nota di copyright */}
          <p className="mt-3 small mb-0">© 1997-2026 Netflix, Inc.</p>
        </Container>
      </footer>
    );
  }
}

export default Footer;