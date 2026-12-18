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
  version "1.17.0"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.0/assemblash-v1.17.0-macos-aarch64.tar.gz"
      sha256 "91b8abf079ca2408d14d281d79fdc76d3cd60e68cf986ee3fc79078b72f6b860"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.0/assemblash-v1.17.0-macos-x86_64.tar.gz"
      sha256 "31441321b7af186403170a8b960dc67db063c497a829298f4d7a54e28950a746"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.0/assemblash-v1.17.0-linux-aarch64.tar.gz"
      sha256 "9c64468e2dea75b0f0208dd98138a087cad02e2a20abc4acd78c5deb00232af2"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.0/assemblash-v1.17.0-linux-x86_64.tar.gz"
      sha256 "38e9d8e056c25d73ca9e7112478761565c36cb5d140ed126dbbd9ebd03741ade"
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
