import { Component } from "react";
import { Container } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Navigation from "./components/fixedComponents/Navigation";
import Footer from "./components/fixedComponents/Footer";
import GenresToolbar from "./components/GenresToolbar";
import MovieGallery from "./components/MovieGallery";
import GALLERIE from "./gallerie";

class App extends Component {
  state = {
    query: "",
  };

  handleSearch = (query) => {
    this.setState({ query });
  };

  render() {
    const { query } = this.state;

    return (
      <>
        {/* Navbar sempre visibile con sfondo più scuro (#141414) */}
        <Navigation onSearch={this.handleSearch} />

        {/* Contenuto principale con sfondo leggermente più chiaro (#1b1b1b) */}
        <Container fluid className="px-4 pt-3">
          {/* Barra "TV Shows" e "Genres": resta sempre visibile anche durante una ricerca */}
          <GenresToolbar titolo="TV Shows" />

          {/* Cambia solo la parte centrale: risultati della ricerca oppure le 3 gallerie della home */}
          {query ? (
            <MovieGallery
              key={query}
              titolo={`Risultati per "${query}"`}
              query={query}
            />
          ) : (
            GALLERIE.map((g) => (
              <MovieGallery key={g.query} titolo={g.titolo} query={g.query} />
            ))
          )}
        </Container>

        {/* Footer sempre visibile in basso */}
        <Footer />
      </>
    );
  }
}

export default App;
