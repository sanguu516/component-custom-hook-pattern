import { renderHook, act } from "@testing-library/react";
import { usePostSearch } from "./usePostSearch";
import { useQuery } from "@tanstack/react-query";

// Mock useQuery
jest.mock("@tanstack/react-query", () => ({
  useQuery: jest.fn(),
}));

// Mock postQueries
jest.mock("@/entities/post", () => ({
  postQueries: {
    all: ["posts"],
    lists: () => ["posts", "list"],
    list: (params: any) => ({
      queryKey: ["posts", "list", params],
      queryFn: jest.fn(),
    }),
  },
}));

describe("usePostSearch", () => {
  const mockRefetch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useQuery as jest.Mock).mockReturnValue({
      data: { posts: [], totalCount: 0 },
      isLoading: false,
      isError: false,
      refetch: mockRefetch,
    });
  });

  it("should initialize with initial params", () => {
    const { result } = renderHook(() => usePostSearch());

    expect(result.current.tempParams).toEqual({ query: "", page: 1 });
    expect(result.current.appliedParams).toEqual({ query: "", page: 1 });
  });

  it("should update tempParams when query changes", () => {
    const { result } = renderHook(() => usePostSearch());

    act(() => {
      result.current.handleQueryChange("new query");
    });

    expect(result.current.tempParams.query).toBe("new query");
    expect(result.current.appliedParams.query).toBe("");
  });

  it("should update appliedParams and reset page when handleSearch is called with new query", () => {
    const { result } = renderHook(() => usePostSearch());

    act(() => {
      result.current.handleQueryChange("new search");
    });

    act(() => {
      result.current.handleSearch();
    });

    expect(result.current.appliedParams.query).toBe("new search");
    expect(result.current.appliedParams.page).toBe(1);
  });

  it("should call refetch when handleSearch is called with same query", () => {
    const { result } = renderHook(() => usePostSearch());

    act(() => {
      result.current.handleSearch();
    });

    expect(mockRefetch).toHaveBeenCalled();
  });

  it("should update appliedParams and tempParams when page changes", () => {
    const { result } = renderHook(() => usePostSearch());

    act(() => {
      result.current.handlePageChange(2);
    });

    expect(result.current.tempParams.page).toBe(2);
    expect(result.current.appliedParams.page).toBe(2);
  });
});
