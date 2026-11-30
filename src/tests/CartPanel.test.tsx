import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import CartPanel from "../components/CartPanel";

describe("CartPanel", () => {
  const sampleBids = [
    {
      paintingId: "1",
      title: "Golden Horizon",
      bidAmount: 1200,
      series: "nature-spirit",
    },
    {
      paintingId: "2",
      title: "Quantum Bloom",
      bidAmount: 850,
      series: "science-art",
    },
  ];

  it("renders the empty state when there are no bids", () => {
    render(<CartPanel bids={[]} onClose={vi.fn()} onRemove={vi.fn()} />);

    expect(screen.getByText("No active bids")).toBeInTheDocument();
    expect(
      screen.getByText("Place a bid on any painting to track it here."),
    ).toBeInTheDocument();
    expect(screen.queryByText("Total committed")).not.toBeInTheDocument();
  });

  it("renders active bids, mapped series labels, and calculates the total", () => {
    render(
      <CartPanel bids={sampleBids} onClose={vi.fn()} onRemove={vi.fn()} />,
    );

    // Singular/plural count check
    expect(screen.getByText("2 active bids")).toBeInTheDocument();

    // Painting titles and formatted amounts
    expect(screen.getByText("Golden Horizon")).toBeInTheDocument();
    expect(screen.getByText("$1,200")).toBeInTheDocument();
    expect(screen.getByText("Nature × Spirit")).toBeInTheDocument();

    expect(screen.getByText("Quantum Bloom")).toBeInTheDocument();
    expect(screen.getByText("$850")).toBeInTheDocument();
    expect(screen.getByText("Science × Art")).toBeInTheDocument();

    // Total sum check (1200 + 850 = 2050)
    expect(screen.getByText("Total committed")).toBeInTheDocument();
    expect(screen.getByText("$2,050")).toBeInTheDocument();
  });

  it("uses singular text when there is exactly 1 bid", () => {
    render(
      <CartPanel bids={[sampleBids[0]]} onClose={vi.fn()} onRemove={vi.fn()} />,
    );
    expect(screen.getByText("1 active bid")).toBeInTheDocument();
  });

  it("calls onRemove with the correct paintingId when Remove is clicked", () => {
    const onRemove = vi.fn();
    render(
      <CartPanel bids={sampleBids} onClose={vi.fn()} onRemove={onRemove} />,
    );

    const removeButtons = screen.getAllByText("Remove");
    fireEvent.click(removeButtons[0]);

    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onRemove).toHaveBeenCalledWith("1");
  });

  it("calls onClose when clicking the close button or backdrop", () => {
    const onClose = vi.fn();
    const { container } = render(
      <CartPanel bids={[]} onClose={onClose} onRemove={vi.fn()} />,
    );

    // Close via '✕' button
    fireEvent.click(screen.getByText("✕"));
    expect(onClose).toHaveBeenCalledTimes(1);

    // Close via backdrop click
    const backdrop = container.querySelector(".bg-black\\/25");
    if (backdrop) {
      fireEvent.click(backdrop);
      expect(onClose).toHaveBeenCalledTimes(2);
    }
  });
});
