import { Component } from "react";

class Poster extends Component {
  render() {
    const imgSrc =
      this.props.src && this.props.src !== "N/A"
        ? this.props.src
        : "https://placehold.co/300x450/1f1f1f/ffffff?text=No+Poster";

    return (
      <img
        src={imgSrc}
        alt={this.props.alt}
        className="img-fluid w-100 netflix-poster"
      />
    );
  }
}

export default Poster;