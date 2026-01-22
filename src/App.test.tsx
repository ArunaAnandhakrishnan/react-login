import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

describe("App Component", () => {
  test("renders login page initially and logs in successfully", () => {
    const { container } = render(<App />);

    const emailInput = screen.getByRole("textbox");
    const passwordInput = container.querySelector(
      'input[type="password"]'
    ) as HTMLInputElement;

    expect(passwordInput).toBeInTheDocument();

    fireEvent.change(emailInput, {
      target: { value: "admin@test.com" },
    });

    fireEvent.change(passwordInput, {
      target: { value: "admin123" },
    });

    fireEvent.click(screen.getByRole("button", { name: /login/i }));

    expect(screen.getByText(/products/i)).toBeInTheDocument();
  });

  test("logout works correctly", () => {
    const { container } = render(<App />);

    const emailInput = screen.getByRole("textbox");
    const passwordInput = container.querySelector(
      'input[type="password"]'
    ) as HTMLInputElement;

    fireEvent.change(emailInput, {
      target: { value: "admin@test.com" },
    });

    fireEvent.change(passwordInput, {
      target: { value: "admin123" },
    });

    fireEvent.click(screen.getByRole("button", { name: /login/i }));

    fireEvent.click(screen.getByRole("button", { name: /logout/i }));

    expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();
  });
});
