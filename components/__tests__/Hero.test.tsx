import { render, screen } from "@testing-library/react";
import Hero from "@/components/Hero";
import { personal } from "@/lib/data";

describe("Hero", () => {
  it("shows the name and role", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      personal.firstName
    );
    expect(screen.getByText(personal.role)).toBeInTheDocument();
  });

  it("offers a resume download link pointing at the CV file", () => {
    render(<Hero />);
    const downloadLinks = screen.getAllByRole("link", { name: /baixar currículo/i });
    expect(downloadLinks[0]).toHaveAttribute("href", personal.resumeUrl);
    expect(downloadLinks[0]).toHaveAttribute("download");
  });
});
