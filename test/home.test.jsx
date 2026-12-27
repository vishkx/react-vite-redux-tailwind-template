import { afterEach, expect, mock, test } from "bun:test";
import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";
import axios from "axios";
import { ThemeProvider } from "next-themes";
import { Provider } from "react-redux";

import Home from "@/pages/Home";
import products from "@/store/slices/productsSlice";

const realGet = axios.get;
afterEach(() => {
  axios.get = realGet;
});

const renderHome = () =>
  render(
    <Provider store={configureStore({ reducer: { products } })}>
      <ThemeProvider
        attribute="class"
        scriptProps={{ type: "application/json" }}
      >
        <Home />
      </ThemeProvider>
    </Provider>,
  );

test("loads products and shows them", async () => {
  axios.get = mock(async () => ({
    status: 200,
    data: { products: [{ id: 1, title: "Notebook" }] },
  }));
  renderHome();

  expect(await screen.findByText("Notebook")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Send a request" }));
  expect(await screen.findByText("Notebook")).toBeTruthy();
  expect(axios.get).toHaveBeenCalledTimes(2);
});

test("says so when the request fails", async () => {
  axios.get = mock(async () => {
    throw new Error("offline");
  });
  renderHome();

  expect(await screen.findByText(/No answer/)).toBeTruthy();
});

test("switches between light and dark", async () => {
  axios.get = mock(async () => ({ status: 200, data: { products: [] } }));
  renderHome();
  await screen.findByText(/in \d+ ms/);
  const wasDark = document.documentElement.classList.contains("dark");

  fireEvent.click(screen.getByRole("button", { name: /Switch to/ }));
  expect(document.documentElement.classList.contains("dark")).toBe(!wasDark);
});
