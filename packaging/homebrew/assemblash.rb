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
  version "1.16.3"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.3/assemblash-v1.16.3-macos-aarch64.tar.gz"
      sha256 "2ea0035f23231f620ee3aab45c1241b04469978b2b2e928f4722655d1e605a8b"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.3/assemblash-v1.16.3-macos-x86_64.tar.gz"
      sha256 "d0679eb618eb6dc2ca2efb696af6c38b9176b4c89d60fc10afaab2443c92373e"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.3/assemblash-v1.16.3-linux-aarch64.tar.gz"
      sha256 "479ffcdc7be64c0f7a5ead5a051d2a848b6e3e99b77ca31bc414a64ec7de355d"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.16.3/assemblash-v1.16.3-linux-x86_64.tar.gz"
      sha256 "3a42df703bd980fc71aae7b099e73892a5eaf9af5abe90eddbd7bcf3543e94b1"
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
