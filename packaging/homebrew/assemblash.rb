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
  version "1.17.13"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.13/assemblash-v1.17.13-macos-aarch64.tar.gz"
      sha256 "4804d052f90de1b5f7037a0f085001f5f4427c0d13a7e86f3944b882ae43f47e"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.13/assemblash-v1.17.13-macos-x86_64.tar.gz"
      sha256 "428899b2064062a59d6320b82c92dd6b95688fa98e6d4ca9b3555f849af43431"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.13/assemblash-v1.17.13-linux-aarch64.tar.gz"
      sha256 "4b4ba02d614f7be49df954118ec632ee56155d0c38dc3086f718d3d09c196abb"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.13/assemblash-v1.17.13-linux-x86_64.tar.gz"
      sha256 "e9e0e2cf2786fd1cabd6b193fe61860ddb75ee8a51147639c9ef6d017e4d6a63"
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
