# Homebrew formula for Assemblash.
#
# STATUS: this formula has not been run on a Mac. It is published so that
# macOS users have a path that is expected to work around Gatekeeper, and
# so that anyone who does run it can report back. Treat it as unverified.
#
# This file is the source of truth. To publish it, copy it to
# `Formula/assemblash.rb` in the tap repository `VidGuiCode/homebrew-tap`,
# which is what makes `brew install VidGuiCode/tap/assemblash` resolve.
#
# Why a tap rather than a .dmg: the released binaries are not signed with an
# Apple Developer ID, so a downloaded .dmg or .tar.gz is quarantined and
# Gatekeeper refuses to open it. Homebrew clears the quarantine attribute on
# what it installs, so this is the macOS path that works without a paid
# developer account.
#
# On a new release, bump `version` and replace the four checksums with the
# matching lines from that release's SHA256SUMS asset.
class Assemblash < Formula
  desc "Structured document engine with a local browser-based editor"
  homepage "https://github.com/VidGuiCode/assemblash"
  version "1.17.7"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.7/assemblash-v1.17.7-macos-aarch64.tar.gz"
      sha256 "c54b3304e6f4aafe74fedeae3b902ccf4ca5a406757ce2feeb97bb7f417d4ba0"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.7/assemblash-v1.17.7-macos-x86_64.tar.gz"
      sha256 "863d8e9ca62d9dc47ca924439c69bb54c12160967df561e90d67930ecf57fa30"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.7/assemblash-v1.17.7-linux-aarch64.tar.gz"
      sha256 "b5ed24e2d10fe5b11a660917552c77b2066011d8c5293f4a3b9351d6205d8bb9"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.7/assemblash-v1.17.7-linux-x86_64.tar.gz"
      sha256 "1aa691678f8487981fbef8e77722553b240dee92d571f06c24702323667b6170"
    end
  end

  def install
    bin.install "assemblash"
    # The archive carries the licence texts the static binary is built from;
    # they travel with the install rather than being dropped on the floor.
    doc.install "README.md", "CHANGELOG.md", "LICENSE", "NOTICE", "THIRD_PARTY_LICENSES.md"
  end

  test do
    assert_match version.to_s, shell_output("#{bin}/assemblash --version")
  end
end
