---
name: gog
description: Google Workspace CLI for Gmail, Calendar, Drive, Contacts, Sheets, and Docs. Use for email, calendar, file management, and Google Workspace operations.
metadata:
  builtin_skill_version: "1.0.0"
  homepage: "https://gogcli.sh"
---

# gog - Google Workspace CLI

Command-line tool for Google Workspace: Gmail, Calendar, Drive, Contacts, Sheets, and Docs.

## Requirements

- **gog CLI**: [Install guide](https://github.com/steipete/gogcli)
- **OAuth setup** with Google Cloud credentials
- **macOS/Linux**: `brew install steipete/tap/gogcli` or download from [releases](https://github.com/steipete/gogcli/releases)

## Setup (One-time)

```bash
# 1. Authenticate with credentials file
gog auth credentials /path/to/client_secret.json

# 2. Add your Google account
gog auth add you@gmail.com --services gmail,calendar,drive,contacts,sheets,docs

# 3. List authenticated accounts
gog auth list
```

## Environment Variables

```bash
# Set default account to avoid repeating --account flag
export GOG_ACCOUNT=you@gmail.com
```

## Gmail

```bash
# Search emails (last 7 days, max 10)
gog gmail search 'newer_than:7d' --max 10

# Search with from/subject filters
gog gmail search 'from:boss@company.com subject:report' --max 5

# Send email
gog gmail send --to a@b.com --subject "Hi" --body "Hello World"

# List recent emails
gog gmail list --max 20

# View specific email
gog gmail view <message_id>
```

## Calendar

```bash
# List upcoming events
gog calendar events primary --from 2024-01-01 --to 2024-01-31

# Create event
gog calendar event create --title "Meeting" --start "2024-01-15T10:00" --end "2024-01-15T11:00"

# List calendars
gog calendar list
```

## Drive

```bash
# Search files
gog drive search "project proposal" --max 10

# Download file
gog drive download <file_id> --out ./downloaded.pdf

# List files in folder
gog drive ls folder-id-here
```

## Contacts

```bash
# List contacts
gog contacts list --max 20

# Search contacts
gog contacts search "John"

# Get contact details
gog contacts get <contact_id>
```

## Sheets

```bash
# Get sheet data
gog sheets get <sheetId> "Tab!A1:D10" --json

# Update cells
gog sheets update <sheetId> "Tab!A1:B2" --values-json '[["A","B"],["1","2"]]' --input USER_ENTERED

# Append rows
gog sheets append <sheetId> "Tab!A:C" --values-json '[["x","y","z"]]' --insert INSERT_ROWS

# Clear data
gog sheets clear <sheetId> "Tab!A2:Z"

# Get metadata (sheet names, dimensions)
gog sheets metadata <sheetId> --json
```

## Docs

```bash
# Export doc to text
gog docs export <docId> --format txt --out /tmp/doc.txt

# Cat (print to stdout)
gog docs cat <docId>

# Copy doc
gog docs copy <docId> --title "Copy of Document"
```

## Scripting Tips

```bash
# Use --json for machine-readable output
gog gmail search 'is:unread' --max 5 --json | jq '.[] | .subject'

# Use --no-input to skip confirmation prompts
gog gmail send --to a@b.com --subject "Report" --body "..." --no-input
```

## Notes

- **Confirm** before sending mail or creating events
- **Sheets** values: use `--values-json` for complex data
- **Docs** in-place edits require Docs API client (not included in gog)

## When to Use

- User asks to send email, check calendar, manage files
- Working with Google Sheets/Docs data
- Automating Google Workspace tasks