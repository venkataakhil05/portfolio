from pypdf import PdfReader

def extract_links():
    reader = PdfReader('../CV (AutoRecovered).pdf')
    links = []
    
    for page_num, page in enumerate(reader.pages):
        if '/Annots' in page:
            for annot in page['/Annots']:
                obj = annot.get_object()
                if '/A' in obj:
                    action = obj['/A'].get_object()
                    if '/URI' in action:
                        links.append((page_num, action['/URI']))
                        
    with open('../cv_links.txt', 'w', encoding='utf-8') as f:
        for page_num, link in links:
            f.write(f"Page {page_num + 1}: {link}\n")
    print("Link extraction complete.")

if __name__ == '__main__':
    extract_links()
