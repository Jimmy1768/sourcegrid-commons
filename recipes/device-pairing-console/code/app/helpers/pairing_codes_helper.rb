require "rqrcode"

module PairingCodesHelper
  # The code drawn as a QR, as an SVG for the page. The SVG is rqrcode's own
  # drawing of a code the server made, so it is marked safe to show as it is.
  QR_OPTIONS = { use_path: true, viewbox: true }.freeze

  def pairing_qr_svg(code)
    RQRCode::QRCode.new(code).as_svg(**QR_OPTIONS).html_safe
  end
end
