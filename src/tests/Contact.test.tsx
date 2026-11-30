import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { HelmetProvider } from "react-helmet-async";
import Contact from "../pages/Contact";

describe("Contact", () => {
  const renderContact = () =>
    render(
      <HelmetProvider>
        <Contact />
      </HelmetProvider>,
    );

  it("submits the contact form and allows sending another message", () => {
    renderContact();

    // Fill out form inputs
    fireEvent.change(screen.getByPlaceholderText("Your name"), {
      target: { value: "Alex Rivera" },
    });
    fireEvent.change(screen.getByPlaceholderText("your@email.com"), {
      target: { value: "alex@example.com" },
    });
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "Auction / Bidding question" },
    });
    fireEvent.change(
      screen.getByPlaceholderText(/Tell me what's on your mind/i),
      {
        target: { value: "When does the current auction close?" },
      },
    );

    // Submit form
    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));

    // Verify confirmation view
    expect(screen.getByText("Message sent!")).toBeInTheDocument();
    expect(screen.queryByPlaceholderText("Your name")).not.toBeInTheDocument();

    // Reset form
    fireEvent.click(screen.getByRole("button", { name: /Send another/i }));
    expect(screen.getByPlaceholderText("Your name")).toBeInTheDocument();
  });
});
