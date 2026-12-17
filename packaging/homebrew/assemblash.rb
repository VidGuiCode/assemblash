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
  version "1.16.6"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.6/assemblash-v1.16.6-macos-aarch64.tar.gz"
      sha256 "9de1fa8db84991c83ba33726b03e6a1089d45454889adba7e675faca406da3f5"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.6/assemblash-v1.16.6-macos-x86_64.tar.gz"
      sha256 "6f6199ccadd2501b0d184ddc63f706eb6d08d0ae559e3fc4f59c88eede6df670"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.6/assemblash-v1.16.6-linux-aarch64.tar.gz"
      sha256 "81bd3cb0119e87b98db05bf7f541457f41f6e4ced3d761451fd6e36be8f7ace5"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.6/assemblash-v1.16.6-linux-x86_64.tar.gz"
      sha256 "595a7877e4612c028fc91b6dc6b6b175ecbb431d44327e31318b45de61948cdf"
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
