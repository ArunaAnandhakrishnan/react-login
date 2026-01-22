import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Menu from "../components/Menu";

describe("Menu Component", () => {
  test("renders menu items and handles clicks", () => {
    const handleChange = jest.fn();

    render(<Menu active="Products" onChange={handleChange} />);

    const productsText = screen.getByText("Products");
    const usersText = screen.getByText("Users");

    const productsItem = productsText.closest('[role="button"]');
    const usersItem = usersText.closest('[role="button"]');

    expect(productsItem).toBeInTheDocument();
    expect(usersItem).toBeInTheDocument();

    // Correct active assertion
    expect(productsItem).toHaveClass("Mui-selected");
    expect(usersItem).not.toHaveClass("Mui-selected");

    fireEvent.click(usersItem!);
    expect(handleChange).toHaveBeenCalledWith("Users");
  });
});
