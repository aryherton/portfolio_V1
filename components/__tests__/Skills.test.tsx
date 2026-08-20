import { render, screen } from "@testing-library/react";
import Skills from "@/components/Skills";
import { skills } from "@/lib/data";

describe("Skills", () => {
  it("renders a progress bar for every skill with the right value", () => {
    render(<Skills />);
    for (const skill of skills) {
      const bar = screen.getByRole("progressbar", { name: skill.name });
      expect(bar).toHaveAttribute("aria-valuenow", String(skill.level));
    }
  });
});
