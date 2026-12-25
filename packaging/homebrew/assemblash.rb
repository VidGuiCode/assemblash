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
  version "1.17.8"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.8/assemblash-v1.17.8-macos-aarch64.tar.gz"
      sha256 "71296606184f543ec2f20d07a30f9df86baaba08d3f159eaf96a7d33b8c6f2fd"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.8/assemblash-v1.17.8-macos-x86_64.tar.gz"
      sha256 "635ae35f46b293d09f3d631f8c46d91c6c9892c1c5030d06f4c3bbc04dd7d065"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.8/assemblash-v1.17.8-linux-aarch64.tar.gz"
      sha256 "7f4350012a2d9e0f9deab9537c489843417c3686a84167200a06e2c587aa5072"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.8/assemblash-v1.17.8-linux-x86_64.tar.gz"
      sha256 "b18c806cd94477e6d4719001d5a939d600c81027ceb29567fc539fa02881e742"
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
