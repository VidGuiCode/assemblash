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
  version "1.17.3"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.3/assemblash-v1.17.3-macos-aarch64.tar.gz"
      sha256 "64e49e00ff46845d2dcfe600708fced3e41526b2474c217b431e6f48d6acf247"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.3/assemblash-v1.17.3-macos-x86_64.tar.gz"
      sha256 "ab64fbc41319a0525866de12e850cbb40487cb69b9f942d4c95e68065c5515f0"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.3/assemblash-v1.17.3-linux-aarch64.tar.gz"
      sha256 "8cbd9da91ddb22bb85b5e727f4b4f8c77c60f797a1076f57c9d854e315f1c2ce"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.3/assemblash-v1.17.3-linux-x86_64.tar.gz"
      sha256 "d87ae4913a1bea28c7df79e38ce5853406f82642849fb559ea7c59b72e23b0d1"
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
