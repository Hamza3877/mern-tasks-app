import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import Pagination from "./Pagination";

afterEach(cleanup);

describe("Pagination", () => {
  it("shows the page info", () => {
    render(<Pagination page={2} pages={4} total={17} onChange={() => {}} />);
    expect(screen.getByText(/17 tasks · Page 2 of 4/)).toBeInTheDocument();
  });

  it("disables Previous on the first page", () => {
    render(<Pagination page={1} pages={3} total={12} onChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
  });

  it("calls onChange with the next page when Next is clicked", async () => {
    const onChange = vi.fn();
    render(<Pagination page={1} pages={3} total={12} onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(onChange).toHaveBeenCalledWith(2);
  });
});