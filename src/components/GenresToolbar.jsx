import { Component } from "react";
import { Dropdown } from "react-bootstrap";
import { BsGridFill, BsGrid3X3GapFill } from "react-icons/bs";

class GenresToolbar extends Component {
  render() {
    return (
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-4">
          <h2 className="mb-0 fw-bold">{this.props.titolo}</h2>

          {/* Selezione del genere */}
          <Dropdown>
            <Dropdown.Toggle
              variant="dark"
              size="sm"
              className="border border-secondary rounded-0 px3"
            >
              Genres
            </Dropdown.Toggle>

            <Dropdown.Menu variant="dark">
              <Dropdown.Item href="#comedy">Comedy</Dropdown.Item>
              <Dropdown.Item href="#drama">Drama</Dropdown.Item>
              <Dropdown.Item href="#thriller">Thriller</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>

        {/* Icone */}
        <div className="d-flex align-items-center gap-3 text-secondary fs-5">
            <BsGridFill className='cursor-pointer' />
            <BsGrid3X3GapFill className='cursor-pointer' />
        </div>
      </div>
    );
  }
}

export default GenresToolbar;