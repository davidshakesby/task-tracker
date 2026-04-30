import { render, screen, fireEvent } from "@testing-library/react";
import { describe, test, expect, beforeEach } from "vitest";
import TaskTracker from "../components/Tracker";

describe("TaskTracker - Add Task", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("adds a new task when Add button is clicked", () => {
    render(<TaskTracker />);

    const input = screen.getByPlaceholderText("Type task here");
    const addButton = screen.getByText("Add");

    fireEvent.change(input, { target: { value: "Buy milk" } });
    fireEvent.click(addButton);

    expect(screen.getByText(/Buy milk/i)).toBeInTheDocument();
  });
});