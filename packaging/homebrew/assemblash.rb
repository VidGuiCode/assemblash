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
  version "1.17.10"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.10/assemblash-v1.17.10-macos-aarch64.tar.gz"
      sha256 "b58e3af1850df015c76bfec3bc8709650e712f87fb9187361223b5ec8be4af99"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.10/assemblash-v1.17.10-macos-x86_64.tar.gz"
      sha256 "080d25cf1e249ff9fd633ffcb190fdb06d856cd74299dbaddccade50e18ac13a"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.10/assemblash-v1.17.10-linux-aarch64.tar.gz"
      sha256 "335dd423b5b6706242b50702304c7ea1ceca9ae96a6001f6b76059e6e7f0cae2"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.10/assemblash-v1.17.10-linux-x86_64.tar.gz"
      sha256 "20c0cc72f7a5bf00a6f15cda87cf3a5bf22aab6197357ed707b4b6bae172573f"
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
