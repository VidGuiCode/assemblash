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
  version "1.16.4"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.4/assemblash-v1.16.4-macos-aarch64.tar.gz"
      sha256 "a7f0ed7ab8168f573a14ec61bbf5068d15e937f7f3ad76ab6cb3e89c9940cb85"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.4/assemblash-v1.16.4-macos-x86_64.tar.gz"
      sha256 "369d3abf5cacfe899246fb852d1d2249b8b57d1246a5cf40ab5be3e06d3ba082"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.4/assemblash-v1.16.4-linux-aarch64.tar.gz"
      sha256 "5f0d8419b92306d843f708c5f200757ab8e9d73dcbbd7bde045255b9702f6010"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.4/assemblash-v1.16.4-linux-x86_64.tar.gz"
      sha256 "acadeae9c7134e1c4f91c01205284215373ba992d27079d234b8dabd571b3c7e"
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
