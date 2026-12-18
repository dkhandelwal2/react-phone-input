import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PhoneInput } from "./phone-input";

describe("PhoneInput", () => {
  it("renders with default country and formatted placeholder", () => {
    render(<PhoneInput defaultCountry="US" />);
    const input = screen.getByRole("textbox");
    expect(input).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Country: United States \(\+1\)/i })
    ).toBeInTheDocument();
  });

  it("supports sm, md, and lg size variants", () => {
    const { rerender, container } = render(<PhoneInput size="sm" />);
    expect(container.querySelector(".h-11")).toBeInTheDocument();

    rerender(<PhoneInput size="md" />);
    expect(container.querySelector(".h-14")).toBeInTheDocument();

    rerender(<PhoneInput size="lg" />);
    expect(container.querySelector(".h-16")).toBeInTheDocument();
  });

  it("auto-detects country when typing an international dial code", () => {
    const onChange = vi.fn();
    render(<PhoneInput defaultCountry="US" onChange={onChange} />);
    const input = screen.getByRole("textbox");

    fireEvent.change(input, { target: { value: "+919876543210" } });

    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({
        country: expect.objectContaining({ code: "IN", dialCode: "+91" }),
        e164: "+919876543210",
        isValid: true,
      })
    );
  });

  it("opens country bottom sheet and selects a country", () => {
    const onChange = vi.fn();
    render(<PhoneInput defaultCountry="US" onChange={onChange} />);

    fireEvent.click(
      screen.getByRole("button", { name: /Country: United States \(\+1\)/i })
    );

    const search = screen.getByRole("textbox", { name: /Search country/i });
    fireEvent.change(search, { target: { value: "Japan" } });
    fireEvent.click(screen.getByRole("option", { name: /Japan/i }));

    expect(
      screen.getByRole("button", { name: /Country: Japan \(\+81\)/i })
    ).toBeInTheDocument();
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({
        country: expect.objectContaining({ code: "JP", dialCode: "+81" }),
      })
    );
  });
});
