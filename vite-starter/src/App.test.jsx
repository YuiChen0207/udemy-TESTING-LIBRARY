import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";
import { describe, expect, test } from "vitest";
import { kebabCaseToTitleCase } from "./helper";

test("button click flow", () => {
  render(<App />);

  // find an element with a role of button and text matching /blue/i
  const buttonElement = screen.getByRole("button", { name: /blue/i });

  // expect the class to be red
  expect(buttonElement).toHaveClass("medium-violet-red");

  // click button
  fireEvent.click(buttonElement);

  // expect the class to be blue
  expect(buttonElement).toHaveClass("midnight-blue");

  // expect the button text to match /red/i
  expect(buttonElement).toHaveTextContent(/red/i);
});

test("checkbox flow", () => {
  // render app
  render(<App />);

  // find elements
  const buttonElement = screen.getByRole("button", { name: /blue/i });
  const checkboxElement = screen.getByRole("checkbox", {
    name: /disable button/i,
  });

  // check initial conditions
  expect(buttonElement).toBeEnabled();
  expect(checkboxElement).not.toBeChecked();

  // click checkbox to disable button and button turns gray
  fireEvent.click(checkboxElement);
  expect(buttonElement).toBeDisabled();
  expect(buttonElement).toHaveClass("gray");

  // click checkbox to re-enable button
  fireEvent.click(checkboxElement);
  expect(buttonElement).toBeEnabled();
  expect(buttonElement).toHaveClass("medium-violet-red");
});

test("checkbox flow after button click", () => {
  // render app
  render(<App />);

  // find elements
  const buttonElement = screen.getByRole("button", { name: /blue/i });
  const checkboxElement = screen.getByRole("checkbox", {
    name: /disable button/i,
  });

  // click button to change to blue
  fireEvent.click(buttonElement);

  // click checkbox to disable button
  fireEvent.click(checkboxElement);
  expect(buttonElement).toBeDisabled();
  expect(buttonElement).toHaveClass("gray");

  // click checkbox to re-enable button
  fireEvent.click(checkboxElement);
  expect(buttonElement).toBeEnabled();
  expect(buttonElement).toHaveClass("midnight-blue");
});

// use describe to group similar tests
describe("kebabCaseToTitleCase", () => {
  test("Works for no hypes", () => {
    expect(kebabCaseToTitleCase("red")).toBe("Red");
  });

  test("Works for one hyphen", () => {
    expect(kebabCaseToTitleCase("midnight-blue")).toBe("Midnight Blue");
  });

  test("Works for multiple inner hyphens", () => {
    expect(kebabCaseToTitleCase("medium-violet-red")).toBe("Medium Violet Red");
  });
});

// render：把 React component 渲染出來
// screen：用來查詢畫面內容
// fireEvent → 模擬使用者事件（click / input / change）
// 底層發生什麼？
// Testing Library 會：
// 建立一個 模擬的 DOM（JSDOM）
// 不是真的瀏覽器
// 但行為像瀏覽器一樣（document、window 都存在）

// 表面：把 <App /> 畫出來
// 底層發生什麼（重點）：
// React 產生 Virtual DOM
// React Testing Library：
// 把 Virtual DOM render 到 JSDOM
// 掛到 document.body
// DOM 結構現在存在於測試環境中
// 到這一步，「畫面」其實已經出現了，只是你看不到

// const headingElement = screen.getByText(/learn react/i);
// 找出畫面中包含「learn react」的元素
// 底層邏輯：
// screen 是對 document.body 的封裝
// getByText：
// 會遍歷 DOM 節點
// 找可被使用者看到的文字
// /learn react/i：
// 正規表達式
// i = case-insensitive
// ⚠️ 如果找不到：
// getByText 會直接 throw error
// 這個 test 立刻 fail

// expect(headingElement).toBeInTheDocument();
// 確認這個元素真的存在於 DOM
// 底層：
// expect 是 assertion function
// toBeInTheDocument：
// 來自 @testing-library/jest-dom
// 檢查元素是否掛在 document 裡
// 如果不是：
// throw assertion error
// test fail

// RTL 官方建議優先使用：
// getByRole → getByLabelText → getByPlaceholderText → getByText → getByTestId


// Unit testing function 的標準格式
// describe("functionName", () => {
//   test("情境 A", () => {
//     expect(fn(inputA)).toBe(outputA);
//   });

//   test("情境 B", () => {
//     expect(fn(inputB)).toBe(outputB);
//   });
// });