import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach,describe, expect, test } from "vitest";
import { DrinkImage } from "@/components/DrinkImage";

const photo = "https://usa.mollytea.com/photo.png";

describe("DrinkImage", () => {
  afterEach(cleanup);

  test("shows the placeholder when there is no photo", () => {
    render(<DrinkImage src="" alt="Jasmine Milk Tea" />);

    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getByText("Photo coming soon")).toBeDefined();
  });

  test("shows the photo when there is one", () => {
    render(<DrinkImage src={photo} alt="Jasmine Milk Tea" />);

    expect(screen.getByRole("img", { name: "Jasmine Milk Tea" })).toBeDefined();
    expect(screen.queryByText("Photo coming soon")).toBeNull();
  });

  test("switches to the placeholder when the photo fails to load", () => {
    render(<DrinkImage src={photo} alt="Jasmine Milk Tea" />);

    fireEvent.error(screen.getByRole("img"));

    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getByText("Photo coming soon")).toBeDefined();
  });

  test("switches to the placeholder when the photo failed before hydration", () => {
    const element = <DrinkImage src={photo} alt="Jasmine Milk Tea" />;
    const container = document.createElement("div");
    document.body.append(container);
    container.innerHTML = renderToString(element);

    // Browsers fire the error again when src is set on a broken photo.
    const image = container.querySelector("img")!;
    Object.defineProperty(image, "src", {
      get: () => image.getAttribute("src"),
      set: () => fireEvent.error(image),
    });

    render(element, { container, hydrate: true });

    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getByText("Photo coming soon")).toBeDefined();
  });
});
