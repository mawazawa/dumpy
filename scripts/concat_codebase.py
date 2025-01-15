import pyperclip

# Function to copy file contents to clipboard
def copy_to_clipboard(file_path: str, description: str) -> None:
    try:
        with open(file_path, 'r', encoding='utf-8') as file:
            content = file.read()
            pyperclip.copy(content)
            logger.info(f"Contents of {description} copied to clipboard.")
    except Exception as e:
        logger.error(f"Failed to copy {description} to clipboard: {str(e)}")

# Ensure the function is called correctly after writing the output file
copy_to_clipboard(output_file, "dump file")