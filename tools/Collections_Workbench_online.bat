@echo off
REM Opens Collections Workbench from its GitHub Pages address in its own Chrome window --
REM no tabs, no address bar, sized and positioned like a docked utility app.
REM Because it loads the live site, every update I push shows up the next time you open it
REM (or press Ctrl+Shift+R in the window). Nothing to download again.
REM
REM This file does NOT need to sit next to index.html any more -- put it anywhere.
REM It keeps using the same small "chrome-app-profile" folder next to itself, so your
REM window size/position carry over. If you move this file somewhere new, copy that folder
REM along (or you'll start with a fresh profile).
REM
REM IMPORTANT: the app's saved data lives in the browser, per web address. The online
REM address starts EMPTY -- bring your data over once with 01-BACKUP in the old copy and
REM 02-RESTORE in this one.
REM
REM Adjust WIDTH/HEIGHT/POSX/POSY to taste (Chrome only applies them on the first launch
REM in a profile; delete the chrome-app-profile folder to reset what it remembers).

set "APPURL=https://zhemmie.github.io/WorkingApp/"

set WIDTH=775
set HEIGHT=600
set POSX=1150
set POSY=0

set "PROFILEDIR=%~dp0chrome-app-profile"

start chrome --app="%APPURL%" --window-size=%WIDTH%,%HEIGHT% --window-position=%POSX%,%POSY% --user-data-dir="%PROFILEDIR%"
