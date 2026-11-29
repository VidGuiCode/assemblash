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
  version "1.15.1"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.15.1/assemblash-v1.15.1-macos-aarch64.tar.gz"
      sha256 "ea54e1c27b25ab427ad05a730ba258a689cc55510587e8214b4f2fa25e59f53e"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.15.1/assemblash-v1.15.1-macos-x86_64.tar.gz"
      sha256 "197dcaa08d47c8000717e4226230149bdf8398abf5134fe64704519e6cbcdafe"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.15.1/assemblash-v1.15.1-linux-aarch64.tar.gz"
      sha256 "a2c5a39f59f2ee18efa79643916ddba08678ad8b15364c0696f05eecb7c59b2f"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.15.1/assemblash-v1.15.1-linux-x86_64.tar.gz"
      sha256 "19e036115c0b62137d4dc8a077d9722670998d8f8558c339858ccb8ace827804"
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
