import { FormEvent, useState } from "react";
import { STORAGE_KEYS } from "@repo/types";
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Label, Textarea } from "@repo/ui";

type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
};

function getSubmissions(): ContactSubmission[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.contactSubmissions);
    return raw ? (JSON.parse(raw) as ContactSubmission[]) : [];
  } catch {
    return [];
  }
}

function saveSubmission(submission: ContactSubmission): void {
  const list = getSubmissions();
  list.unshift(submission);
  localStorage.setItem(STORAGE_KEYS.contactSubmissions, JSON.stringify(list));
}

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveSubmission({
      id: `contact_${Date.now().toString(36)}`,
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
    });
    setSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  }

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Contact</p>
        <h1 className="text-3xl font-bold tracking-tight">Get in Touch</h1>
        <p className="text-sm text-muted-foreground">
          We typically respond within one business day. For order issues, include your order ID.
        </p>
      </header>

      {submitted ? (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="font-semibold">Message sent</p>
            <p className="text-sm text-muted-foreground">
              Thank you for reaching out. Your message has been saved and our team will follow up soon.
            </p>
            <Button type="button" variant="outline" className="mt-4" onClick={() => setSubmitted(false)}>
              Send another message
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Contact Form</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Name</Label>
                  <Input
                    id="contact-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-subject">Subject</Label>
                <Input
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>
              <Button type="submit">Send Message</Button>
            </form>
          </CardContent>
        </Card>
      )}
    </section>
  );
}
