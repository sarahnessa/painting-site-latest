import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { HelmetProvider } from "react-helmet-async";
import SeriesPage from "../pages/SeriesPage";

// Mock the paintings data so tests have predictable titles, bids, and future dates
vi.mock("../data/paintings", () => ({
  seriesConfig: {
    "nature-spirit": {
      label: "Nature × Spirit",
      tagline: "Quiet conversations with the living world.",
      description: "Test description for Nature Spirit",
      accent: "#E68A00",
      accentSoft: "#FFF6D0",
    },
    "science-art": {
      label: "Science × Art",
      tagline: "Microscopic wonders.",
      description: "Test description for Science Art",
      accent: "#4338CA",
      accentSoft: "#EEF2FF",
    },
    "travel-gems": {
      label: "Travel Gems",
      tagline: "Postcards in oil.",
      description: "Test description for Travel Gems",
      accent: "#FF4D6D",
      accentSoft: "#FFD6E3",
    },
  },
  paintings: [
    {
      id: "p-nature-1",
      series: "nature-spirit",
      title: "Forest Light",
      medium: "Oil on canvas",
      size: "24 × 30 in",
      year: 2026,
      description: "Sunlight through redwoods.",
      imageUrl: "/forest.jpg",
      startingBid: 400,
      currentBid: 500,
      bidCount: 2,
      auctionEnds: new Date(Date.now() + 86_400_000), // 24 hours from now
    },
    {
      id: "p-science-1",
      series: "science-art",
      title: "Mitosis Study",
      medium: "Oil on canvas",
      size: "18 × 24 in",
      year: 2026,
      description: "Cell division.",
      imageUrl: "/mitosis.jpg",
      startingBid: 300,
      currentBid: 300,
      bidCount: 0,
      auctionEnds: new Date(Date.now() + 3_600_000), // 1 hour from now (urgent)
    },
  ],
}));

describe("SeriesPage", () => {
  const renderPage = (
    seriesId: "nature-spirit" | "science-art" | "travel-gems" = "nature-spirit",
    onBidPlaced = vi.fn(),
    activeBids: Record<string, number> = {},
  ) =>
    render(
      <HelmetProvider>
        <SeriesPage
          seriesId={seriesId}
          onBidPlaced={onBidPlaced}
          activeBids={activeBids}
        />
      </HelmetProvider>,
    );

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders only paintings matching the selected seriesId", () => {
    renderPage("nature-spirit");

    expect(
      screen.getByRole("heading", { name: "Nature × Spirit" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Forest Light")).toBeInTheDocument();
    expect(screen.queryByText("Mitosis Study")).not.toBeInTheDocument();
  });

  it("validates minimum bid increment (+$50) and submits a valid bid", () => {
    const onBidPlaced = vi.fn();
    renderPage("nature-spirit", onBidPlaced);

    // Open the BidModal
    fireEvent.click(screen.getByRole("button", { name: /Place a Bid/i }));
    expect(
      screen.getByRole("heading", { name: "Place a Bid" }),
    ).toBeInTheDocument();

    const input = screen.getByRole("spinbutton");
    // Default value should be currentBid (500) + 50 = 550
    expect(input).toHaveValue(550);

    // Enter a bid below minimum ($520 < $550)
    fireEvent.change(input, { target: { value: "520" } });
    fireEvent.click(screen.getByRole("button", { name: /Confirm Bid/i }));

    expect(screen.getByText("Minimum bid is $550")).toBeInTheDocument();
    expect(onBidPlaced).not.toHaveBeenCalled();

    // Click a quick-bid button (+250 over min -> $800) and confirm
    fireEvent.click(screen.getByRole("button", { name: "$800" }));
    fireEvent.click(screen.getByRole("button", { name: /Confirm Bid/i }));

    expect(onBidPlaced).toHaveBeenCalledWith(
      "p-nature-1",
      "Forest Light",
      800,
      "nature-spirit",
    );
    // Modal should close after submitting
    expect(
      screen.queryByRole("heading", { name: "Place a Bid" }),
    ).not.toBeInTheDocument();
  });

  it("shows active user bid badge and changes button text to Raise My Bid", () => {
    renderPage("nature-spirit", vi.fn(), { "p-nature-1": 600 });

    expect(screen.getByText("Your bid: $600")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Raise My Bid/i }),
    ).toBeInTheDocument();
  });
});
