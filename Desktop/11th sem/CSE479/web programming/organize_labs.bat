@echo off
REM Go to the correct folder (update this path as needed)
cd "C:\Users\Sabrina Akter\Documents\SE479 Web Programming\Web-Programming"

REM Loop through lab HTML, CSS, and JS files
for %%F in (lab*.html lab*.css lab*.js) do (
    for /f "tokens=1 delims=." %%A in ("%%F") do (
        set "FILENAME=%%A"
        call :extract_lab_folder "%%A" folder
        mkdir "%folder%" 2>nul
        move "%%F" "%folder%\"
    )
)

REM Use Git to add, commit, and push
git add .
git commit -m "Organized lab files into separate folders"
git push origin master

pause
exit /b

:extract_lab_folder
setlocal EnableDelayedExpansion
set "filename=%~1"
for /f "tokens=1 delims=_" %%B in ("!filename!") do (
    set "folder=%%B"
)
endlocal & set "%~2=%folder%"
