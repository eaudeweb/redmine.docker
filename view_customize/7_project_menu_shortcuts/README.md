# Project menu keyboard shortcuts

Create one View Customize entry with these values:

| Field | Value |
| --- | --- |
| Path pattern | `/.*` |
| Project pattern | *(empty)* |
| Insertion position | `Bottom of all pages` |
| Type | `JavaScript` |
| Comment | Adds Alt shortcuts to the project menu |
| Enabled | Yes |
| Private | No, after testing |

Paste the contents of `code.js` into the Code field.

Hold **Alt** to underline the shortcut letters in the project menu. Press a
letter while holding **Alt** to follow the corresponding tab. A bare **Alt**
press suppresses the browser menu action when the browser lets the page handle it.

| Tab | Shortcut |
| --- | --- |
| Overview | Alt+O |
| Activity | Alt+A |
| Roadmap | Alt+R |
| Issues | Alt+I |
| New issue | Alt+N |
| Spent time | Alt+T |
| Agile | Alt+G |
| Documents | Alt+D |
| Wiki | Alt+W |
| Settings | Alt+S |
| Banner | Alt+B |
| Periodic Tasks | Alt+P |

Shortcuts apply to the tabs Redmine renders for the current project and user.
**Agile** uses **Alt+G** because **Activity** uses **Alt+A**.
**New issue** uses the dedicated tab when it is enabled in Redmine settings.
Some browsers or desktop environments reserve Alt combinations and may handle
them before the page receives them.
