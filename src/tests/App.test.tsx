import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import App from "../App";

// Mock child components to isolate App's state and routing logic
vi.mock("./components/EntryModal", () => ({
  default: ({ onClose }: { onClose: () => void }) => (
    <div data-testid="entry-modal">
      <button onClick={onClose}>Close Modal</button>
    </div>
  ),
}));

vi.mock("./components/Nav", () => ({
  default: ({
    page,
    onNav,
    cartCount,
    onCartOpen,
  }: {
    page: string;
    onNav: (p: string) => void;
    cartCount: number;
    onCartOpen: () => void;
  }) => (
    <nav data-testid="nav">
      <span data-testid="current-page">{page}</span>
      <span data-testid="cart-count">{cartCount}</span>
      <button onClick={() => onNav("home")}>Nav Home</button>
      <button onClick={() => onNav("nature-spirit")}>Nav Nature</button>
      <button onClick={() => onNav("contact")}>Nav Contact</button>
      <button onClick={onCartOpen}>Open Cart</button>
    </nav>
  ),
}));

vi.mock("./pages/Home", () => ({
  default: ({ onNav }: { onNav: (p: string) => void }) => (
    <div data-testid="home-page">
      <button onClick={() => onNav("science-art")}>Explore Science</button>
    </div>
  ),
}));

vi.mock("./pages/SeriesPage", () => ({
  default: ({
    seriesId,
    onBidPlaced,
    activeBids,
  }: {
    seriesId: string;
    onBidPlaced: (
      id: string,
      title: string,
      amount: number,
      series: string,
    ) => void;
    activeBids: Record<string, number>;
  }) => (
    <div data-testid="series-page">
      <span data-testid="series-id">{seriesId}</span>
      <span data-testid="active-bids">{JSON.stringify(activeBids)}</span>
      <button onClick={() => onBidPlaced("p1", "Starry Sky", 500, seriesId)}>
        Place Bid 500
      </button>
      <button onClick={() => onBidPlaced("p1", "Starry Sky", 750, seriesId)}>
        Update Bid 750
      </button>
    </div>
  ),
}));

vi.mock("./pages/Contact", () => ({
  default: () => <div data-testid="contact-page">Contact Page</div>,
}));

vi.mock("./components/CartPanel", () => ({
  default: ({
    bids,
    onClose,
    onRemove,
  }: {
    bids: Array<{ paintingId: string; title: string; bidAmount: number }>;
    onClose: () => void;
    onRemove: (id: string) => void;
  }) => (
    <div data-testid="cart-panel">
      <span data-testid="cart-items">{JSON.stringify(bids)}</span>
      <button onClick={() => onRemove("p1")}>Remove p1</button>
      <button onClick={onClose}>Close Cart</button>
    </div>
  ),
}));

vi.mock("./components/BlobShape", () => ({
  default: () => <div data-testid="blob-shape" />,
}));

describe("App", () => {
  beforeEach(() => {
    // Mock window.scrollTo since JSDOM doesn't implement it
    window.scrollTo = vi.fn();
  });

  it("renders EntryModal by default and closes it on action", () => {
    render(<App />);
    expect(screen.getByTestId("entry-modal")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Close Modal"));
    expect(screen.queryByTestId("entry-modal")).not.toBeInTheDocument();
  });

  it("navigates between pages and scrolls to top", () => {
    render(<App />);
    expect(screen.getByTestId("home-page")).toBeInTheDocument();
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: "smooth",
    });

    // Navigate to SeriesPage via Nav
    fireEvent.click(screen.getByText("Nav Nature"));
    expect(screen.getByTestId("series-page")).toBeInTheDocument();
    expect(screen.getByTestId("series-id")).toHaveTextContent("nature-spirit");

    // Navigate to Contact via Footer button
    fireEvent.click(screen.getByText("Get in touch →"));
    expect(screen.getByTestId("contact-page")).toBeInTheDocument();
  });

  it("places, updates, and removes bids while managing cart state", () => {
    render(<App />);

    // Go to a series page
    fireEvent.click(screen.getByText("Explore Science"));
    expect(screen.getByTestId("series-id")).toHaveTextContent("science-art");

    // Place initial bid -> opens cart and increments count
    fireEvent.click(screen.getByText("Place Bid 500"));
    expect(screen.getByTestId("cart-panel")).toBeInTheDocument();
    expect(screen.getByTestId("cart-count")).toHaveTextContent("1");
    expect(screen.getByTestId("active-bids")).toHaveTextContent('{"p1":500}');

    // Update existing bid for the same painting -> count stays 1, amount updates
    fireEvent.click(screen.getByText("Update Bid 750"));
    expect(screen.getByTestId("cart-count")).toHaveTextContent("1");
    expect(screen.getByTestId("active-bids")).toHaveTextContent('{"p1":750}');

    // Remove bid -> count returns to 0
    fireEvent.click(screen.getByText("Remove p1"));
    expect(screen.getByTestId("cart-count")).toHaveTextContent("0");
    expect(screen.getByTestId("active-bids")).toHaveTextContent("{}");

    // Close cart
    fireEvent.click(screen.getByText("Close Cart"));
    expect(screen.queryByTestId("cart-panel")).not.toBeInTheDocument();
  });
});
