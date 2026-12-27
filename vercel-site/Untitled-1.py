from pathlib import Path


def pad_pdf_to_size(input_path: str, output_path: str, target_bytes: int) -> None:
    data = Path(input_path).read_bytes()

    if len(data) >= target_bytes:
        Path(output_path).write_bytes(data)
        return

    needed = target_bytes - len(data)
    # PDF comments starting with '%' are ignored by readers; keep room for newline + trailer
    prefix = b"\n%"
    suffix = b"\n"
    if needed <= len(prefix) + len(suffix):
        padding = b" " * needed
    else:
        padding = prefix + (b"0" * (needed - len(prefix) - len(suffix))) + suffix

    Path(output_path).write_bytes(data + padding)


# Example: pad to 500 KB (500 * 1024 bytes)
pad_pdf_to_size(r"C:\Users\User\Downloads\GD- Assessment Task.pdf", r"C:\Users\User\Downloads\vercelil ithaan file\output.pdf", 300 * 1024 * 1024)
