import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import ProductList from "../components/ProductList";
import axios from "axios";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("ProductList Component", () => {
  beforeEach(() => {
    mockedAxios.get.mockResolvedValue({
      data: [
        { id: 1, title: "Laptop", category: "Electronics", price: 50000 },
        { id: 2, title: "Shirt", category: "Clothing", price: 1500 },
        { id: 3, title: "Phone", category: "Electronics", price: 30000 },
        { id: 4, title: "Shoes", category: "Fashion", price: 2000 },
        { id: 5, title: "Watch", category: "Fashion", price: 4000 },
        { id: 6, title: "Bag", category: "Fashion", price: 2500 },
      ],
    } as any);
  });

  test("renders product table with fetched data", async () => {
    render(<ProductList />);

    expect(await screen.findByText("Laptop")).toBeInTheDocument();

    const electronicsCells = screen.getAllByText("Electronics");
    expect(electronicsCells.length).toBeGreaterThan(0);

    expect(screen.getByText("50000")).toBeInTheDocument();
  });


  test("filters products using search input", async () => {
    render(<ProductList />);

    await screen.findByText("Laptop");

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "shirt" } });

    expect(screen.getByText("Shirt")).toBeInTheDocument();
    expect(screen.queryByText("Laptop")).not.toBeInTheDocument();
  });

  test("shows no products when API call fails", async () => {
    mockedAxios.get.mockRejectedValueOnce(new Error("API Error"));

    render(<ProductList />);

    await waitFor(() => {
      expect(screen.queryByText("Laptop")).not.toBeInTheDocument();
    });
  });

  test("handles pagination next and prev buttons", async () => {
    render(<ProductList />);

    await screen.findByText("Laptop");

    // Page 1
    expect(screen.getByText(/Page 1 of/i)).toBeInTheDocument();

    const nextBtn = screen.getByText("Next");
    fireEvent.click(nextBtn);

    // Page 2
    expect(screen.getByText(/Page 2 of/i)).toBeInTheDocument();
    expect(screen.getByText("Bag")).toBeInTheDocument();

    const prevBtn = screen.getByRole("button", { name: /prev/i });
    fireEvent.click(prevBtn);

    // Back to Page 1
    expect(screen.getByText("Laptop")).toBeInTheDocument();
  });

test("disables pagination buttons correctly", async () => {
  render(<ProductList />);

  await screen.findByText("Laptop");

  const prevBtn = screen.getByText("Prev").closest("button");
  const nextBtn = screen.getByText("Next").closest("button");

  expect(prevBtn).toBeDisabled();
  expect(nextBtn).not.toBeDisabled();

  fireEvent.click(nextBtn!);

  expect(prevBtn).not.toBeDisabled();
});

});
