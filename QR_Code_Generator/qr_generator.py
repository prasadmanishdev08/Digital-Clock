import qrcode

# Ask user for input
data = input("Enter the text or URL to generate QR code: ")

# Validate input (optional but recommended)
if not data.strip():
    print(" Error: Input cannot be empty.")
else:
    # Set up QR code
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=10,
        border=4,
    )

    qr.add_data(data)
    qr.make(fit=True)

    # Create the image
    img = qr.make_image(fill_color="black", back_color="white")

    # Save the image
    output_file = "my_qr_code.png"
    img.save(output_file)

    print(f" QR Code generated and saved as '{output_file}'")
