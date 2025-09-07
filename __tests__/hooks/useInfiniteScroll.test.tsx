import { renderHook } from "@testing-library/react"
import { useInfiniteScroll } from "../../hooks/useInfiniteScroll"
import jest from "jest" // Import jest to fix the undeclared variable error

// Mock IntersectionObserver
const mockIntersectionObserver = jest.fn()
mockIntersectionObserver.mockReturnValue({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
})

window.IntersectionObserver = mockIntersectionObserver

describe("useInfiniteScroll", () => {
  const mockOnLoadMore = jest.fn()

  beforeEach(() => {
    mockOnLoadMore.mockClear()
    mockIntersectionObserver.mockClear()
  })

  it("should create IntersectionObserver with correct options", () => {
    renderHook(() =>
      useInfiniteScroll({
        hasMore: true,
        loading: false,
        onLoadMore: mockOnLoadMore,
        threshold: 0.8,
      }),
    )

    expect(mockIntersectionObserver).toHaveBeenCalledWith(expect.any(Function), { threshold: 0.8 })
  })

  it("should return loadingRef", () => {
    const { result } = renderHook(() =>
      useInfiniteScroll({
        hasMore: true,
        loading: false,
        onLoadMore: mockOnLoadMore,
      }),
    )

    expect(result.current.loadingRef).toBeDefined()
    expect(result.current.loadingRef.current).toBe(null)
  })

  it("should use default threshold when not provided", () => {
    renderHook(() =>
      useInfiniteScroll({
        hasMore: true,
        loading: false,
        onLoadMore: mockOnLoadMore,
      }),
    )

    expect(mockIntersectionObserver).toHaveBeenCalledWith(expect.any(Function), { threshold: 0.8 })
  })
})
