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
  version "1.16.0"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.0/assemblash-v1.16.0-macos-aarch64.tar.gz"
      sha256 "98bda24ff1e38f01ee10328991fab236990b72250cbc0eb3497d9e221cf7e2c4"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.0/assemblash-v1.16.0-macos-x86_64.tar.gz"
      sha256 "7bb51c5777210ec86d223e1bfe1644c55a2ffb165aa39d2a8be4b9e19fc76a7a"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.0/assemblash-v1.16.0-linux-aarch64.tar.gz"
      sha256 "3ca402f48b5a4e0d1c9839a08b783c33bfc48e07d3a9cb1cd27777a2de930a14"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.0/assemblash-v1.16.0-linux-x86_64.tar.gz"
      sha256 "c8d301ea82ebcbf186d5e3ac8f20b378907b07bb4215fc50f56f1998c8fef04f"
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
