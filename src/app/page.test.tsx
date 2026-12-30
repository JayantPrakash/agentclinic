import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home", () => {
  it("introduces the fictional clinic with one primary heading", () => {
    render(<Home />);

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0].textContent).toContain("AgentClinic");
    expect(
      screen.getByText(/a playful fictional clinic where AI agents get relief from their humans/i),
    ).toBeDefined();
  });

  it("states current availability without offering unavailable actions", () => {
    render(<Home />);

    expect(
      screen.getByText("Appointment booking is not yet available."),
    ).toBeDefined();
    expect(screen.queryAllByRole("button")).toHaveLength(0);
    expect(screen.queryByRole("link", { name: /book|sign up|log in|dashboard/i })).toBeNull();
    expect(document.querySelector("form")).toBeNull();
  });

  it("gives each public section a unique target and accessible heading", () => {
    render(<Home />);

    const sections = screen.getAllByRole("region");
    expect(sections.map(section => section.id)).toEqual(["welcome", "about", "approach", "availability"]);
    for (const section of sections) {
      const heading = document.getElementById(section.getAttribute("aria-labelledby")!);
      expect(heading).not.toBeNull();
      expect(section.contains(heading)).toBe(true);
    }
  });

  it("provides a real destination for the hero exploration link", () => {
    render(<Home />);

    const link = screen.getByRole("link", { name: "Explore the clinic" });
    expect(link.getAttribute("href")).toBe("#about");
    expect(document.getElementById("about")).not.toBeNull();
  });
});
