import { Component } from "react";
import { ListGroup } from "react-bootstrap";
import SingleComment from "./SingleComment";

class CommentList extends Component {
  render() {
    const { comments, onCommentChange } = this.props;

    if (comments.length === 0) {
      return (
        <p className="text-secondary small mb-0">
          Nessuna recensione presente.
        </p>
      );
    }

    return (
      <ListGroup>
        {comments.map((comment) => (
          <SingleComment
            key={comment._id}
            comment={comment}
            onCommentChange={onCommentChange}
          />
        ))}
      </ListGroup>
    );
  }
}

export default CommentList;