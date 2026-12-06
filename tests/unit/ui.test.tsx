// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Disclosure } from "@/components/ui/Disclosure";

afterEach(cleanup);

describe("Button", () => {
  it("renders a link when it has an href", () => {
    render(<Button href="/products">Explore products</Button>);
    const link = screen.getByRole("link", { name: "Explore products" });
    expect(link).toHaveAttribute("href", "/products");
  });

  it("renders a type=button button without an href", () => {
    render(<Button>Talk to Oceania</Button>);
    expect(screen.getByRole("button", { name: "Talk to Oceania" })).toHaveAttribute("type", "button");
  });

  it("can submit a form when asked", () => {
    render(<Button type="submit">Send</Button>);
    expect(screen.getByRole("button", { name: "Send" })).toHaveAttribute("type", "submit");
  });

  it("is disabled and busy while loading", () => {
    render(<Button loading>Send</Button>);
    const button = screen.getByRole("button", { name: /Send/ });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });
});

function DialogHarness() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        More about Santosh
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} label="Santosh Patil">
        <p>Grows soybean in Bori.</p>
        <button type="button">A control inside</button>
      </Dialog>
    </>
  );
}

describe("Dialog", () => {
  it("is closed until opened", () => {
    render(<DialogHarness />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens with focus inside, labelled", async () => {
    const user = userEvent.setup();
    render(<DialogHarness />);
    await user.click(screen.getByRole("button", { name: "More about Santosh" }));
    const dialog = screen.getByRole("dialog", { name: "Santosh Patil" });
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    render(<DialogHarness />);
    const trigger = screen.getByRole("button", { name: "More about Santosh" });
    await user.click(trigger);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("closes from its own close button", async () => {
    const user = userEvent.setup();
    render(<DialogHarness />);
    await user.click(screen.getByRole("button", { name: "More about Santosh" }));
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("Disclosure", () => {
  it("renders native details and summary", () => {
    const { container } = render(
      <Disclosure summary="Farmer details">
        <p>Village: Bori</p>
      </Disclosure>,
    );
    const details = container.querySelector("details");
    expect(details).not.toBeNull();
    expect(details?.querySelector("summary")).toHaveTextContent("Farmer details");
    expect(details).not.toHaveAttribute("open");
  });

  it("can start open", () => {
    const { container } = render(
      <Disclosure summary="Farmer details" defaultOpen>
        <p>Village: Bori</p>
      </Disclosure>,
    );
    expect(container.querySelector("details")).toHaveAttribute("open");
  });
});
