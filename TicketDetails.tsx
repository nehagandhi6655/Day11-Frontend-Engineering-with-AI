
import { useEffect, useState, type FormEvent } from "react";

import {
  getTicket,
  updateTicket,
  getComments,
  createComment,
} from "../services/ticketService";

import type {
  Ticket,
  Comment,
} from "../services/ticketService";

interface TicketDetailsProps {
  ticketId: number;
  onBack: () => void;
}

function TicketDetails({ ticketId, onBack }: TicketDetailsProps) {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadDetails() {
      setLoading(true);
      setError("");

      try {
        const [ticketData, commentData] = await Promise.all([
          getTicket(ticketId),
          getComments(ticketId),
        ]);

        if (!cancelled) {
          setTicket(ticketData);
          setComments(commentData);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load ticket details."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadDetails();

    return () => {
      cancelled = true;
    };
  }, [ticketId]);

  async function handleStatusChange(value: Ticket["status"]) {
    try {
      setError("");

      const updatedTicket = await updateTicket(ticketId, {
        status: value,
      });

      setTicket(updatedTicket);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update ticket status."
      );
    }
  }

  async function handleAddComment(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!newComment.trim()) {
      setError("Please enter a comment.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await createComment(ticketId, newComment.trim(), 1);

      setNewComment("");

      const updatedComments = await getComments(ticketId);
      setComments(updatedComments);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to add comment."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <main className="ticket-details">
        <p role="status">Loading ticket details...</p>
      </main>
    );
  }

  if (!ticket) {
    return (
      <main className="ticket-details">
        <p role="alert">{error || "Ticket not found."}</p>
        <button type="button" onClick={onBack}>
          Back to Tickets
        </button>
      </main>
    );
  }

  return (
    <main className="ticket-details">
      <button type="button" onClick={onBack}>
        Back to Tickets
      </button>

      <h1>{ticket.title}</h1>

      <p>{ticket.description || "No description available."}</p>

      <p>
        <strong>Ticket ID:</strong> {ticket.id}
      </p>

      <p>
        <strong>Priority:</strong> {ticket.priority}
      </p>

      <div className="status-control">
        <label htmlFor="detail-status">
          Update Ticket Status
        </label>

        <select
          id="detail-status"
          value={ticket.status}
          onChange={(e) =>
            handleStatusChange(e.target.value as Ticket["status"])
          }
        >
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      {error && (
        <p role="alert" className="error-message">
          {error}
        </p>
      )}

      <section className="comments-section" aria-labelledby="comments-heading">
        <h2 id="comments-heading">Comments</h2>

        {comments.length === 0 ? (
          <p>No comments yet.</p>
        ) : (
          comments.map((comment) => (
            <article key={comment.id} className="comment-card">
              <p>{comment.body}</p>
              <small>User ID: {comment.user_id}</small>
            </article>
          ))
        )}

        <form className="comment-form" onSubmit={handleAddComment}>
          <label htmlFor="new-comment">
            Add a Comment
          </label>

          <textarea
            id="new-comment"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            maxLength={1000}
            required
            placeholder="Write your comment..."
          />

          <button type="submit" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Comment"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default TicketDetails;
