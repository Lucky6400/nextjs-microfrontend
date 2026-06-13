import { FormEvent, useState } from "react";
import { addReview, generateId } from "@repo/storage";
import type { Review } from "@repo/types";
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Label, Textarea } from "@repo/ui";

type ReviewFormProps = {
  productId: string;
  onSubmitted?: () => void;
};

export default function ReviewForm({ productId, onSubmitted }: ReviewFormProps) {
  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!author.trim() || !title.trim() || !body.trim()) return;

    const review: Review = {
      id: generateId("review"),
      productId,
      author: author.trim(),
      title: title.trim(),
      body: body.trim(),
      rating,
      createdAt: new Date().toISOString(),
      verified: false,
    };

    addReview(review);
    setAuthor("");
    setTitle("");
    setBody("");
    setRating(5);
    setSubmitted(true);
    onSubmitted?.();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Write a Review</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor={`review-author-${productId}`}>Your name</Label>
            <Input
              id={`review-author-${productId}`}
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              placeholder="Alex M."
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor={`review-rating-${productId}`}>Rating</Label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((value) => (
                <Button
                  key={value}
                  type="button"
                  size="sm"
                  variant={rating === value ? "default" : "outline"}
                  onClick={() => setRating(value)}
                  aria-label={`Rate ${value} stars`}
                >
                  {value}★
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor={`review-title-${productId}`}>Title</Label>
            <Input
              id={`review-title-${productId}`}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Summarize your experience"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor={`review-body-${productId}`}>Review</Label>
            <Textarea
              id={`review-body-${productId}`}
              value={body}
              onChange={(event) => setBody(event.target.value)}
              placeholder="What did you like or dislike?"
              rows={4}
              required
            />
          </div>

          <Button type="submit">Submit Review</Button>
          {submitted ? (
            <p className="text-sm text-emerald-700">Thanks! Your review has been saved.</p>
          ) : null}
        </form>
      </CardContent>
    </Card>
  );
}
