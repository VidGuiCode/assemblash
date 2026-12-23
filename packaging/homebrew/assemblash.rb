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
  version "1.17.6"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.6/assemblash-v1.17.6-macos-aarch64.tar.gz"
      sha256 "4c33893e09ba9ecd6165113e7673d852242ee2ac5c223d048cdb40298dc9c0a3"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.6/assemblash-v1.17.6-macos-x86_64.tar.gz"
      sha256 "e379ed12c36007336e1dcc8397e4b4e3e28367f3c542f34870f4ff2e0ee186ab"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.6/assemblash-v1.17.6-linux-aarch64.tar.gz"
      sha256 "791053982f0dc2686493f892c130830574cf1459f7b40a77036874a9cd15594f"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.6/assemblash-v1.17.6-linux-x86_64.tar.gz"
      sha256 "43f44559c9588e4342a3f806ac4fd12d72b04090ce5f8b627e06b31d52fb9dee"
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
