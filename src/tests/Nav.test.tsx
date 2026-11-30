import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Nav from "../components/Nav";

describe("Nav", () => {
  it("calls onNav when clicking the logo or active links", () => {
    const onNav = vi.fn();
    render(
      <Nav page="home" onNav={onNav} cartCount={0} onCartOpen={vi.fn()} />,
    );

    // Click Contact (appears in both desktop and mobile nav)
    const contactButtons = screen.getAllByRole("button", { name: "Contact" });
    fireEvent.click(contactButtons[0]);
    expect(onNav).toHaveBeenCalledWith("contact");

    // Click Logo
    fireEvent.click(screen.getByRole("button", { name: /S\. Nessa/i }));
    expect(onNav).toHaveBeenCalledWith("home");
  });

  it("keeps WIP series links disabled and does not call onNav when clicked", () => {
    const onNav = vi.fn();
    render(
      <Nav page="home" onNav={onNav} cartCount={0} onCartOpen={vi.fn()} />,
    );

    const wipLink = screen.getAllByText("Nature × Spirit")[0];
    expect(wipLink).toHaveAttribute("aria-disabled", "false");

    fireEvent.click(wipLink);

    expect(wipLink).toHaveAttribute("aria-disabled", "true");
    expect(onNav).not.toHaveBeenCalled();
  });

  it("displays the cart badge only when cartCount > 0 and triggers onCartOpen", () => {
    const onCartOpen = vi.fn();
    const { rerender } = render(
      <Nav page="home" onNav={vi.fn()} cartCount={0} onCartOpen={onCartOpen} />,
    );

    // Badge should not appear when count is 0
    expect(screen.queryByText("0")).not.toBeInTheDocument();

    // Rerender with active bids
    rerender(
      <Nav page="home" onNav={vi.fn()} cartCount={3} onCartOpen={onCartOpen} />,
    );
    expect(screen.getByText("3")).toBeInTheDocument();

    // Clicking Bids button opens cart
    fireEvent.click(screen.getByRole("button", { name: /Bids/i }));
    expect(onCartOpen).toHaveBeenCalledTimes(1);
  });
});
