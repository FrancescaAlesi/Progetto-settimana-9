import { Component } from 'react'
import { Container } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Header from './components/fixedComponents/Header'
import Footer from './components/fixedComponents/Footer'

class App extends Component {
  state = {
    query: '',
  }

  handleSearch = (query) => {
    this.setState({ query })
  }

  render() {
    return (
      <>
        <Header onSearch={this.handleSearch} />

        <Container fluid className="px-4 py-5">
          {this.state.query ? (
            <h4>Risultati per: "{this.state.query}"</h4>
          ) : (
            <p className="text-secondary">
              Qui verranno caricate le gallerie dei film.
            </p>
          )}
        </Container>

        <Footer />
      </>
    )
  }
}

export default App