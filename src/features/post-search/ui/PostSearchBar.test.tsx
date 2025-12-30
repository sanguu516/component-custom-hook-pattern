import { render, screen, fireEvent } from "@testing-library/react";
import { PostSearchBar } from "./PostSearchBar";
import "@testing-library/jest-dom";

describe("PostSearchBar", () => {
  const mockOnQueryChange = jest.fn();
  const mockOnSearch = jest.fn();

  it("should call onQueryChange when typing", () => {
    render(
      <PostSearchBar
        query=""
        onQueryChange={mockOnQueryChange}
        onSearch={mockOnSearch}
      />
    );

    const input = screen.getByPlaceholderText("Search posts...");
    fireEvent.change(input, { target: { value: "test" } });

    expect(mockOnQueryChange).toHaveBeenCalledWith("test");
  });

  it("should call onSearch when clicking search button", () => {
    render(
      <PostSearchBar
        query="test"
        onQueryChange={mockOnQueryChange}
        onSearch={mockOnSearch}
      />
    );

    const button = screen.getByRole("button", { name: /search/i });
    fireEvent.click(button);

    expect(mockOnSearch).toHaveBeenCalled();
  });

  it("should call onSearch when pressing Enter key", () => {
    render(
      <PostSearchBar
        query="test"
        onQueryChange={mockOnQueryChange}
        onSearch={mockOnSearch}
      />
    );

    const input = screen.getByPlaceholderText("Search posts...");
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(mockOnSearch).toHaveBeenCalled();
  });

  it("should show loading state on button", () => {
    render(
      <PostSearchBar
        query="test"
        onQueryChange={mockOnQueryChange}
        onSearch={mockOnSearch}
        isLoading={true}
      />
    );

    const button = screen.getByRole("button");
    expect(button).toHaveTextContent("Loading...");
  });
});
