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
  version "1.17.2"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.2/assemblash-v1.17.2-macos-aarch64.tar.gz"
      sha256 "6bd61abbacf46b72bbd5697b10953664a4d43f70aded34c8ce2ff460858fee69"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.2/assemblash-v1.17.2-macos-x86_64.tar.gz"
      sha256 "33aeecb158929b389d5577a89d62eab2f8b4d77a552ca46370231eb10e2e807c"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.2/assemblash-v1.17.2-linux-aarch64.tar.gz"
      sha256 "fabd047af10cbfe44d1733074ad2f91fd29d646673b09e66f19b18ddee612677"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.2/assemblash-v1.17.2-linux-x86_64.tar.gz"
      sha256 "75e71154ce76cd87ecc52c0d2d69f6888b7ba0a32cd13ab57b9a86368fc8db4a"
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
