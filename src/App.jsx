import { Component } from "react";
import { Container, Row } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Navigation from "./components/fixedComponents/Navigation";
import Footer from "./components/fixedComponents/Footer";
import GenresToolbar from "./components/GenresToolbar";
import MovieGallery from "./components/MovieGallery";
import SingleMovie from "./components/SingleMovie";
import GALLERIE from "./gallerie";

class App extends Component {
  state = {
    query: "",
    activeSection: "home",
    selectedGenre: "",
    myList: JSON.parse(localStorage.getItem("netflix_my_list")) || [],
  };

  handleSearch = (query) => {
    this.setState({ query, selectedGenre: "" });
  };

  handleSelectSection = (section) => {
    this.setState({
      activeSection: section,
      query: "",
      selectedGenre: "",
    });
  };

  handleSelectGenre = (genre) => {
    this.setState({
      selectedGenre: genre,
      query: "",
    });
  };

  handleToggleFavorite = (movie) => {
    this.setState((prev) => {
      const esiste = prev.myList.some((m) => m.imdbID === movie.imdbID);
      const nuovaLista = esiste
        ? prev.myList.filter((m) => m.imdbID !== movie.imdbID)
        : [...prev.myList, movie];

      localStorage.setItem("netflix_my_list", JSON.stringify(nuovaLista));
      return { myList: nuovaLista };
    });
  };

  getToolbarTitle = () => {
    const { activeSection } = this.state;
    if (activeSection === "tv-shows") return "TV Shows";
    if (activeSection === "movies") return "Movies";
    if (activeSection === "recently-added") return "Recently Added";
    if (activeSection === "my-list") return "My List";
    return "Home";
  };

  getOmdbType = () => {
    const { activeSection } = this.state;
    if (activeSection === "tv-shows") return "series";
    if (activeSection === "movies") return "movie";
    return "";
  };

  render() {
    const { query, activeSection, selectedGenre, myList } = this.state;
    const omdbType = this.getOmdbType();

    return (
      <>
        {/* Navbar superiore con i 5 link funzionanti */}
        <Navigation
          activeSection={activeSection}
          myListCount={myList.length}
          onSearch={this.handleSearch}
          onSelectSection={this.handleSelectSection}
        />

        {/* Contenuto principale */}
        <Container fluid className="px-4 pt-3">
          {/* Toolbar con titolo dinamico e dropdown Genres */}
          <GenresToolbar
            titolo={this.getToolbarTitle()}
            selectedGenre={selectedGenre}
            onSelectGenre={this.handleSelectGenre}
          />

          {/* 1. Sezione My List */}
          {activeSection === "my-list" && !query && !selectedGenre ? (
            <section className="mb-4">
              {myList.length === 0 ? (
                <p className="text-secondary">
                  La tua lista è vuota. Apri i dettagli di un film e clicca sul
                  cuoricino per salvarlo qui!
                </p>
              ) : (
                <Row className="row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-6 g-2">
                  {myList.map((movie) => (
                    <SingleMovie
                      key={movie.imdbID}
                      movie={movie}
                      isFavorite={true}
                      onToggleFavorite={this.handleToggleFavorite}
                    />
                  ))}
                </Row>
              )}
            </section>
          ) : query ? (
            /* 2. Risultati da ricerca */
            <MovieGallery
              key={`${query}-${omdbType}`}
              titolo={`Risultati per "${query}"`}
              query={query}
              type={omdbType}
              myList={myList}
              onToggleFavorite={this.handleToggleFavorite}
            />
          ) : selectedGenre ? (
            /* 3. Risultati filtrati dal dropdown Genres */
            <MovieGallery
              key={`${selectedGenre}-${omdbType}`}
              titolo={`Genere: ${selectedGenre.toUpperCase()}`}
              query={selectedGenre}
              type={omdbType}
              myList={myList}
              onToggleFavorite={this.handleToggleFavorite}
            />
          ) : activeSection === "recently-added" ? (
            /* 4. Sezione Recently Added (uscite recenti) */
            <MovieGallery
              key="recently-added"
              titolo="Aggiunti di recente"
              query="new"
              year="2025"
              myList={myList}
              onToggleFavorite={this.handleToggleFavorite}
            />
          ) : (
            /* 5. Gallerie standard (Home, Tv Shows o Movies) */
            GALLERIE.map((g) => (
              <MovieGallery
                key={`${g.query}-${omdbType}`}
                titolo={g.titolo}
                query={g.query}
                type={omdbType}
                myList={myList}
                onToggleFavorite={this.handleToggleFavorite}
              />
            ))
          )}
        </Container>

        {/* Footer */}
        <Footer />
      </>
    );
  }
}

export default App;