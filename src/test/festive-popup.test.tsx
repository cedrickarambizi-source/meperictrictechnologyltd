import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import FestivePopup, { FESTIVE_SESSION_KEY, isFestiveSeason } from "@/components/layout/FestivePopup";

vi.mock("@/components/layout/WelcomePopup", () => ({ default: () => <div>Regular welcome</div> }));
vi.mock("framer-motion", () => ({ useReducedMotion: () => false }));

describe("seasonal greeting rules", () => {
  beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date(2026, 11, 25)); sessionStorage.clear(); });
  afterEach(() => { cleanup(); vi.useRealTimers(); });

  it("opens immediately and closes at exactly four seconds", () => {
    render(<FestivePopup />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(3999));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows only once per browser session even on remount", () => {
    const first = render(<FestivePopup />);
    expect(sessionStorage.getItem(FESTIVE_SESSION_KEY)).toBe("true");
    first.unmount();
    render(<FestivePopup />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("can be dismissed with the close button", () => {
    render(<FestivePopup />);
    fireEvent.click(screen.getByRole("button", { name: "Close festive popup" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("includes all of January 5 and stops on January 6", () => {
    expect(isFestiveSeason(new Date(2027, 0, 5, 23, 59, 59, 999))).toBe(true);
    expect(isFestiveSeason(new Date(2027, 0, 6))).toBe(false);
    vi.setSystemTime(new Date(2027, 0, 6));
    render(<FestivePopup />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByText("Regular welcome")).toBeInTheDocument();
  });
});