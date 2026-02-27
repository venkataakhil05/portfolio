from pypdf import PdfReader

def extract_text():
    reader = PdfReader('../CV (AutoRecovered).pdf')
    text = ''
    for page in reader.pages:
        text += page.extract_text() + '\n'
        
    with open('../cv_text.txt', 'w', encoding='utf-8') as f:
        f.write(text)
    print("Text extraction complete.")

if __name__ == '__main__':
    extract_text()
