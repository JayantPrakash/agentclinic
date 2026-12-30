import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import MainLayout from "./MainLayout";
import Home from "@/app/page";

describe("MainLayout", () => {
  it("renders the header, main, and footer landmarks in order", () => {
    const { container } = render(
      <MainLayout>
        <p>Page content</p>
      </MainLayout>,
    );

    const header = screen.getByRole("banner");
    const main = screen.getByRole("main");
    const footer = screen.getByRole("contentinfo");

    expect(Array.from(container.firstElementChild!.children)).toEqual([
      header,
      main,
      footer,
    ]);
    expect(within(header).getByRole("link", { name: "AgentClinic" })).toBeDefined();
    expect(within(footer).getByText("A fictional clinic for AI agents.")).toBeDefined();
  });

  it("places the home page inside a single main landmark", () => {
    render(
      <MainLayout>
        <Home />
      </MainLayout>,
    );

    expect(screen.getAllByRole("main")).toHaveLength(1);
    expect(
      within(screen.getByRole("main")).getByRole("heading", {
        level: 1,
        name: /AgentClinic/,
      }),
    ).toBeDefined();
  });

  it("provides an operable skip destination and all three navigation links", () => {
    render(<MainLayout><Home /></MainLayout>);

    const main = screen.getByRole("main");
    expect(main.id).toBe("main-content");
    expect(main.getAttribute("tabindex")).toBe("-1");
    expect(screen.getByRole("link", { name: "Skip to main content" }).getAttribute("href")).toBe(`#${main.id}`);
    const navigation = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(navigation).getAllByRole("link").map(link => link.textContent)).toEqual(["About", "Approach", "Availability"]);
  });

  it("keeps every public link on a valid unique page target", () => {
    render(<MainLayout><Home /></MainLayout>);

    const ids = Array.from(document.querySelectorAll("[id]"), element => element.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const link of screen.getAllByRole("link")) {
      const href = link.getAttribute("href");
      expect(href).toMatch(/^#.+/);
      expect(document.getElementById(href!.slice(1))).not.toBeNull();
    }
    expect(screen.getByRole("link", { name: "Back to top" }).getAttribute("href")).toBe("#welcome");
  });
});
