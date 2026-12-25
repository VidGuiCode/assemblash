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
  version "1.17.9"
  license "Apache-2.0"

  on_macos do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.9/assemblash-v1.17.9-macos-aarch64.tar.gz"
      sha256 "a9ae7fac903822db1ef1a6e2acc74d445c2409da77abb7fa528d3bceeb47cd41"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.9/assemblash-v1.17.9-macos-x86_64.tar.gz"
      sha256 "86d15273b4e4cbb0dc804786620fb83a613b92d2843d006c3b1a1900f7a64190"
    end
  end

  on_linux do
    on_arm do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.9/assemblash-v1.17.9-linux-aarch64.tar.gz"
      sha256 "153dd3bb264630c36353711d8afcdd4285e82fcb9d98fa8bbc456571f76816cc"
    end
    on_intel do
      url "https://github.com/VidGuiCode/assemblash/releases/download/v1.17.9/assemblash-v1.17.9-linux-x86_64.tar.gz"
      sha256 "80661a90279a9dbd9298536f853b9b6dfda04f7ff3f3fa63accf5e297a98e95a"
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
