import { Component } from "react";
import { COMMENTS_URL, authHeaders } from "../config";
import CommentList from "./CommentList";
import AddComment from "./AddComment";
import Loading from "./Loading";
import ErrorAlert from "./ErrorAlert";

class CommentArea extends Component {
  state = {
    comments: [],
    isLoading: false,
    errore: null,
  };

  componentDidMount() {
    this.fetchComments();
  }

  componentWillUnmount() {
    this.controller?.abort();
  }

  fetchComments = async () => {
    this.controller = new AbortController();
    const { signal } = this.controller;
    this.setState({ isLoading: true, errore: null });

    try {
      const response = await fetch(COMMENTS_URL + this.props.elementId, {
        headers: authHeaders(),
        signal,
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      this.setState({ comments: data });
    } catch (err) {
      if (err.name !== "AbortError") {
        this.setState({ errore: err.message });
      }
    } finally {
      if (!signal.aborted) {
        this.setState({ isLoading: false });
      }
    }
  };

  render() {
    const { comments, isLoading, errore } = this.state;

    return (
      <div>
        {/* Form per aggiungere una nuova recensione */}
        <AddComment
          elementId={this.props.elementId}
          onCommentChange={this.fetchComments}
        />

        {/* Spinner durante il caricamento dei commenti */}
        {isLoading && <Loading />}

        {/* Alert in caso di errore nel recupero dei commenti */}
        {errore && <ErrorAlert messaggio={errore} />}

        {/* Lista delle recensioni esistenti */}
        {!isLoading && !errore && (
          <CommentList
            comments={comments}
            onCommentChange={this.fetchComments}
          />
        )}
      </div>
    );
  }
}

export default CommentArea;