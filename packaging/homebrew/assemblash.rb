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
  version "1.16.1"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.1/assemblash-v1.16.1-macos-aarch64.tar.gz"
      sha256 "6eb92612c8f0ea362034698772d9db5582809224e8f0d87311a879d678daeb19"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.1/assemblash-v1.16.1-macos-x86_64.tar.gz"
      sha256 "d4da1f54f2fe5b96cd1e9091e0f6cad6bbbc47e1c1b57b94871c651528c23cf0"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.1/assemblash-v1.16.1-linux-aarch64.tar.gz"
      sha256 "49dbcf9c0e5d0000f3b16f5349f480d02d24f7b8edd69cfb56edf8d6e393fc79"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.1/assemblash-v1.16.1-linux-x86_64.tar.gz"
      sha256 "a812dbd0a9950fe5182835d6b5278bc4d958716d374071d8b3823a8ca96dc64c"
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
