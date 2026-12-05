' Start the word-bank auto-upload watcher silently (no console window).
' Put a shortcut to this file in the Windows Startup folder.
Dim shell, py, script, workDir
Set shell = CreateObject("WScript.Shell")
py = "C:\Users\17718\.workbuddy\binaries\python\versions\3.13.12\pythonw.exe"
script = "D:\workbuddy\2026-11-21-20-47-58\wb_autosync.py"
workDir = "D:\workbuddy\2026-11-21-20-47-58"

If Not CreateObject("Scripting.FileSystemObject").FileExists(py) Then
    py = "D:\Program Files\WorkBuddy\resources\vendor\python\pythonw.exe"
End If

shell.CurrentDirectory = workDir
shell.Run """" & py & """ """ & script & """", 0, False
