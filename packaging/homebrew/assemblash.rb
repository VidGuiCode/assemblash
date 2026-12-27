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
  version "1.17.12"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.12/assemblash-v1.17.12-macos-aarch64.tar.gz"
      sha256 "a4deb14e77e68e06c18d4d285156ff3116f7fbff1b301a6ccb28fc62bd7b2bf4"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.12/assemblash-v1.17.12-macos-x86_64.tar.gz"
      sha256 "8f3497407fd8620de31531223f80a4d2312991f3348c581311f7ccb59c84e550"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.12/assemblash-v1.17.12-linux-aarch64.tar.gz"
      sha256 "01284efa3cff7b1811e8946ab9215412947e4b3530456436ae4066010dec0e95"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.12/assemblash-v1.17.12-linux-x86_64.tar.gz"
      sha256 "55cb7107c9d7cf1f7a07cc515900755005867cbee8e3e724952b201e7f478a37"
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
