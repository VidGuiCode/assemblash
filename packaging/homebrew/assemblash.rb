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
  version "1.16.2"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.2/assemblash-v1.16.2-macos-aarch64.tar.gz"
      sha256 "b93c89574680a32a19a1e965ec5c6152d09238283e7e8d575115e46d648915b7"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.2/assemblash-v1.16.2-macos-x86_64.tar.gz"
      sha256 "de6d3f06c33f82831403ebb0ee55ef6d24d33b806844c32b8dbb15c984082c8b"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.2/assemblash-v1.16.2-linux-aarch64.tar.gz"
      sha256 "cf2e13132e6b1e297e528c786c475d85c4383b6af74e1b9eb37e36e825633f94"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.2/assemblash-v1.16.2-linux-x86_64.tar.gz"
      sha256 "3cb1aaa6aa7e72372fa2c6688ace69625af035e6d59fa3e55314fe558e2013c4"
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
