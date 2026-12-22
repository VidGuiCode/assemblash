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
  version "1.17.5"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.5/assemblash-v1.17.5-macos-aarch64.tar.gz"
      sha256 "84f734fef3996701f9f9bea7125c960ba8d121e60dd7dc8ae056d84122eda593"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.5/assemblash-v1.17.5-macos-x86_64.tar.gz"
      sha256 "ab3b0814d798d310195abaade8b6e50f4bd00c5894e7f4cec0f01b8d1661b541"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.5/assemblash-v1.17.5-linux-aarch64.tar.gz"
      sha256 "2fef07473bdcd02098ef22477590c87214dd8c627cdfa5fbbe4fbc942f43d9b2"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.5/assemblash-v1.17.5-linux-x86_64.tar.gz"
      sha256 "074b4f218c9599eb402517b75ab2d31f6b404b67867354f7abed16aa6bc5048e"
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
