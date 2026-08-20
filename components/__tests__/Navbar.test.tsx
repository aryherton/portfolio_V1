import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Navbar from "@/components/Navbar";
import { socials } from "@/lib/data";

describe("Navbar", () => {
  it("links to GitHub, LinkedIn and YouTube", () => {
    render(<Navbar />);
    for (const social of socials) {
      const links = screen.getAllByRole("link", { name: social.name });
      expect(links[0]).toHaveAttribute("href", social.url);
      expect(links[0]).toHaveAttribute("target", "_blank");
      expect(links[0]).toHaveAttribute("rel", expect.stringContaining("noopener"));
    }
  });

  it("toggles the mobile menu when the button is clicked", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    expect(screen.queryByRole("button", { name: /fechar menu/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /abrir menu/i }));
    expect(screen.getByRole("button", { name: /fechar menu/i })).toBeInTheDocument();
  });
});
