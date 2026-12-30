import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import RootLayout, { metadata } from "./layout";

function renderRootDocument() {
  const markup = renderToStaticMarkup(
    <RootLayout>
      <h1>Test page</h1>
      <p>Content supplied by the current route.</p>
    </RootLayout>,
  );

  return new DOMParser().parseFromString(markup, "text/html");
}

describe("RootLayout", () => {
  it("exports metadata identifying the fictional clinic", () => {
    expect(metadata.title).toBe("AgentClinic");
    expect(metadata.description).toBe(
      "A playful fictional clinic where AI agents get relief from their humans.",
    );
  });

  it("declares English as the document language", () => {
    const renderedDocument = renderRootDocument();

    expect(renderedDocument.documentElement.lang).toBe("en");
  });

  it("wraps route content in the shared application shell", () => {
    const renderedDocument = renderRootDocument();
    const main = renderedDocument.body.querySelector("main");

    expect(
      Array.from(
        renderedDocument.body.querySelectorAll("header, main, footer"),
        (element) => element.tagName,
      ),
    ).toEqual(["HEADER", "MAIN", "FOOTER"]);
    expect(renderedDocument.body.querySelectorAll("main")).toHaveLength(1);
    expect(main?.querySelector("h1")?.textContent).toBe("Test page");
    expect(main?.querySelector("p")?.textContent).toBe(
      "Content supplied by the current route.",
    );
  });
});
