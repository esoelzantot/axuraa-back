import re

# Files to update with their protected endpoints
files_config = {
    'service-api.md': {
        'protected': ['POST', 'PUT', 'DELETE', 'PATCH'],
        'public': ['GET']
    },
    'client-api.md': {
        'protected': ['POST', 'PUT', 'DELETE', 'PATCH'],
        'public': ['GET']
    },
    'feature-api.md': {
        'protected': ['POST', 'PUT', 'DELETE', 'PATCH'],
        'public': ['GET']
    },
    'testimonial-api.md': {
        'protected': ['POST', 'PUT', 'DELETE'],
        'public': ['GET']
    },
    'team-member-api.md': {
        'protected': ['POST', 'PUT', 'DELETE', 'PATCH'],
        'public': ['GET']
    },
    'technology-api.md': {
        'protected': ['POST',  'PUT', 'DELETE'],
        'public': ['GET']
    },
    'contact-request-api.md': {
        'protected': ['PUT', 'DELETE'],  # POST stays public for contact form
        'public': ['GET', 'POST']
    }
}

def update_docs():
    import os
    docs_dir = r'd:\CodiVera\Axuraa\Back-end-Axuraa\docs'
    
    for filename, config in files_config.items():
        filepath = os.path.join(docs_dir, filename)
        
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Update Overview section
            if filename == 'contact-request-api.md':
                overview_note = '''## Overview

هذا الملف يحتوي على توثيق شامل لـ Contact Request API.

**ملاحظة:** بعد تطبيق نظام المصادقة، عمليات التحديث والحذف تتطلب JWT Token.  
عمليات القراءة (GET) وإنشاء طلب اتصال (POST) متاحة بدون مصادقة.'''
            else:
                overview_note = '''## Overview

هذا الملف يحتوي على توثيق شامل لـ {} API.

**ملاحظة:** بعد تطبيق نظام المصادقة، جميع عمليات الإنشاء والتعديل والحذف تتطلب JWT Token.  
عمليات القراءة (GET) متاحة بدون مصادقة.'''.format(filename.replace('-api.md', '').replace('-', ' ').title())
            
            # Replace overview
            content = re.sub(
                r'## Overview\s+.*?(?=### APIs List)',
                overview_note + '\n\n',
                content,
                flags=re.DOTALL
            )
            
            # Update APIs List table - mark protected endpoints
            lines = content.split('\n')
            new_lines = []
            for line in lines:
                if '|' in line and any(method in line for method in ['POST', 'PUT', 'DELETE', 'PATCH']):
                    # Check if this is a protected endpoint
                    is_protected = False
                    for method in config['protected']:
                        if f'| {method} ' in line or f'| {method}\t' in line:
                            is_protected = True
                            break
                    
                    if is_protected and '**مطلوب (JWT)**' not in line:
                        # Replace غير مطلوب with **مطلوب (JWT)**
                        line = line.replace('| غير مطلوب      |', '| **مطلوب (JWT)** |')
                        line = line.replace('| غير مطلوب |', '| **مطلوب (JWT)** |')
                
                new_lines.append(line)
            
            content = '\n'.join(new_lines)
            
            # Save updated content
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            
            print(f'✅ Updated {filename}')
            
        except Exception as e:
            print(f'❌ Error updating {filename}: {e}')

if __name__ == '__main__':
    update_docs()
    print('\n✅ All docs updated successfully!')
