import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import UserList from "../components/UserList";
import axios from "axios";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("UserList Component", () => {
  const usersMock = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    email: `user${i + 1}@test.com`,
    username: `user${i + 1}`,
    name: { firstname: `User${i + 1}`, lastname: "Test" },
  }));

  beforeEach(() => {
    // Default API success response
    mockedAxios.get.mockResolvedValue({ data: usersMock });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("renders users after API call", async () => {
    render(<UserList />);

    // Wait for first user to appear
    expect(await screen.findByText("User1 Test")).toBeInTheDocument();

    // Check email and username
    expect(screen.getByText("user1@test.com")).toBeInTheDocument();
    expect(screen.getByText("user1")).toBeInTheDocument();
  });

  test("filters users using search input", async () => {
    render(<UserList />);
    await screen.findByText("User1 Test");

    const input = screen.getByRole("textbox"); // TextField role
    fireEvent.change(input, { target: { value: "User5" } });

    expect(screen.getByText("User5 Test")).toBeInTheDocument();
    expect(screen.queryByText("User1 Test")).not.toBeInTheDocument();
  });

  test("handles API failure gracefully", async () => {
    mockedAxios.get.mockRejectedValueOnce(new Error("API Error"));

    // Suppress console.error for this test
    jest.spyOn(console, "error").mockImplementation(() => {});

    render(<UserList />);

    // TextField should still render
    expect(await screen.findByRole("textbox")).toBeInTheDocument();

    // No users displayed
    expect(screen.queryByText("User1 Test")).not.toBeInTheDocument();
    expect(screen.queryByText("User2 Test")).not.toBeInTheDocument();
  });

  test("pagination buttons disabled correctly", async () => {
    render(<UserList />);
    await screen.findByText("User1 Test");

    const prevBtn = screen.getByText("Prev").closest("button");
    const nextBtn = screen.getByText("Next").closest("button");

    // First page: Prev disabled, Next enabled
    expect(prevBtn).toBeDisabled();
    expect(nextBtn).not.toBeDisabled();

    // Go to next page
    nextBtn && fireEvent.click(nextBtn);

    // Second page: Prev enabled, Next disabled
    expect(prevBtn).not.toBeDisabled();
    expect(nextBtn).toBeDisabled();
  });

  test("pagination displays correct page number", async () => {
    render(<UserList />);
    await screen.findByText("User1 Test");

    // First page
    expect(screen.getByText("Page 1 of 2")).toBeInTheDocument();

    const nextBtn = screen.getByText("Next").closest("button");
    nextBtn && fireEvent.click(nextBtn);

    // Second page
    expect(screen.getByText("Page 2 of 2")).toBeInTheDocument();
  });

  test("clicking pagination buttons updates displayed users", async () => {
    render(<UserList />);
    await screen.findByText("User1 Test");

    const nextBtn = screen.getByText("Next").closest("button");
    nextBtn && fireEvent.click(nextBtn);

    // Users on second page should display
    expect(screen.getByText("User6 Test")).toBeInTheDocument();
    expect(screen.queryByText("User1 Test")).not.toBeInTheDocument();

    const prevBtn = screen.getByText("Prev").closest("button");
    prevBtn && fireEvent.click(prevBtn);

    // Back to first page
    expect(screen.getByText("User1 Test")).toBeInTheDocument();
    expect(screen.queryByText("User6 Test")).not.toBeInTheDocument();
  });
});
