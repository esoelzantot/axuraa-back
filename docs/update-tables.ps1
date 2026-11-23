# Script to add authentication headers to all API documentation files

$docs_dir = "d:\CodiVera\Axuraa\Back-end-Axuraa\docs"

# File configs
$files = @(
    @{
        name = "service-api.md"
        endpoints = @{
            "1" = @{ method = "POST"; protected = $true }
            "4" = @{ method = "PUT"; protected = $true }
            "5" = @{ method = "DELETE"; protected = $true }
            "6" = @{ method = "PATCH"; protected = $true }
        }
    }
    @{
        name = "feature-api.md"
        endpoints = @{
            "1" = @{ method = "POST"; protected = $true }
            "4" = @{ method = "PUT"; protected = $true }
            "5" = @{ method = "DELETE"; protected = $true }
            "6" = @{ method = "PATCH"; protected = $true }
        }
    }
    @{
        name = "testimonial-api.md"
        endpoints = @{
            "1" = @{ method = "POST"; protected = $true }
            "4" = @{ method = "PUT"; protected = $true }
            "5" = @{ method = "DELETE"; protected = $true }
        }
    }
    @{
        name = "team-member-api.md"
        endpoints = @{
            "1" = @{ method = "POST"; protected = $true }
            "4" = @{ method = "PUT"; protected = $true }
            "5" = @{ method = "DELETE"; protected = $true }
            "6" = @{ method = "PATCH"; protected = $true }
        }
    }
    @{
        name = "technology-api.md"
        endpoints = @{
            "1" = @{ method = "POST"; protected = $true }
            "4" = @{ method = "PUT"; protected = $true }
            "5" = @{ method = "DELETE"; protected = $true }
        }
    }
    @{
        name = "contact-request-api.md"
        endpoints = @{
            "4" = @{ method = "PUT"; protected = $true }
            "5" = @{ method = "DELETE"; protected = $true }
        }
    }
)

foreach ($file in $files) {
    $filepath = Join-Path $docs_dir $file.name
    
    if (Test-Path $filepath) {
        $content = Get-Content $filepath -Raw -Encoding UTF8
        
        # Add Authentication column to table if missing
        if ($content -notmatch '\| Authentication') {
            $content = $content -replace '(\| Description\s+)\|', '$1| Authentication |'
            
            # Add separator
            $content = $content -replace '(\|\s*-+\s*\|)(\r?\n\| \d+)', '$1 --------------- |$2'
            
            # Mark protected endpoints
            foreach ($ep in $file.endpoints.GetEnumerator()) {
                if ($ep.Value.protected) {
                    # Update table rows
                    $content = $content -replace "(\|\s*$($ep.Key)\s*\|[^\|]+\|[^\|]+\|[^\|]+)\|", '$1| **مطلوب (JWT)** |'
                }
            }
            
            # Fill GET endpoints as public
            $content = $content -replace '(\|\s*\d+\s*\|\s*GET\s*\|[^\|]+\|[^\|]+)\|', '$1| غير مطلوب       |'
        }
        
        # Save
        $content | Set-Content $filepath -Encoding UTF8 -NoNewline
        Write-Host "✅ Updated $($file.name)" -ForegroundColor Green
    }
}

Write-Host "`n✅ All files updated!" -ForegroundColor Green
