import { render, screen } from "@testing-library/react";
import Projects from "@/components/Projects";
import { projects } from "@/lib/data";

describe("Projects", () => {
  it("marks every placeholder project clearly", () => {
    render(<Projects />);
    const placeholderBadges = screen.getAllByText("Placeholder");
    const placeholderCount = projects.filter((p) => p.placeholder).length;
    expect(placeholderBadges).toHaveLength(placeholderCount);
  });

  it("shows 'Link em breve' instead of a broken link when there is no project link", () => {
    render(<Projects />);
    for (const project of projects) {
      if (!project.link) {
        expect(screen.getAllByText("Link em breve").length).toBeGreaterThan(0);
        break;
      }
    }
  });
});
