import { render, screen } from "@testing-library/react";
import SummaryForm from "../pages/summary/SummaryForm";
import { test } from "vitest";
import userEvent from "@testing-library/user-event";

test("Initial conditions", () => {
  render(<SummaryForm />);

  // Checkbox is unchecked by default
  const checkbox = screen.getByRole("checkbox", {
    name: "I agree to Terms and Conditions",
  });
  expect(checkbox).not.toBeChecked();

  // Button is disabled by default
  const button = screen.getByRole("button", { name: "Confirm order" });
  expect(button).toBeDisabled();
});

test("Checkbox enables button on first click and disables on second click", async () => {
  const user = userEvent.setup();

  render(<SummaryForm />);

  const checkbox = screen.getByRole("checkbox", {
    name: "I agree to Terms and Conditions",
  });
  const button = screen.getByRole("button", { name: "Confirm order" });

  // Checking checkbox enables button
  await user.click(checkbox);
  expect(button).toBeEnabled();

  // Unchecking checkbox again disables button
  await user.click(checkbox);
  expect(button).toBeDisabled();
});

test("Popover responds to hover", async () => {
  const user = userEvent.setup();
  render(<SummaryForm />);

  // Popover starts out hidden
  const nullPopover = screen.queryByText(
    /no ice cream will actually be delivered/i,
  );
  expect(nullPopover).not.toBeInTheDocument();

  // Popover appears upon mouseover of checkbox label
  const termsAndConditions = screen.getByText(/terms and conditions/i);
  await user.hover(termsAndConditions);
  const popover = screen.getByText(/no ice cream will actually be delivered/i);
  expect(popover).toBeInTheDocument();

  // Popover disappears upon mouseout of checkbox label
  await user.unhover(termsAndConditions);
  expect(popover).not.toBeInTheDocument();
});
