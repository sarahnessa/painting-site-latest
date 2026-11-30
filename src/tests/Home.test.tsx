import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { HelmetProvider } from "react-helmet-async";
import Home from "../pages/Home";

describe("Home", () => {
  it("renders artist bio, disables WIP series buttons, and navigates on Inquire", () => {
    const onNav = vi.fn();
    render(
      <HelmetProvider>
        <Home onNav={onNav} />
      </HelmetProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "Sarah Nessa" }),
    ).toBeInTheDocument();

    // Series buttons are currently disabled in the UI
    const natureBtn = screen.getByRole("button", { name: /Nature × Spirit/i });
    expect(natureBtn).not.toBeDisabled();
    fireEvent.click(natureBtn);
    expect(natureBtn).toBeDisabled();
    expect(onNav).not.toHaveBeenCalled();

    // Inquire button navigates to contact
    fireEvent.click(screen.getByRole("button", { name: /Inquire/i }));
    expect(onNav).toHaveBeenCalledWith("contact");
  });
});
