@echo off
set "PATH=C:\Program Files\nodejs;C:\Program Files\Git\cmd;%PATH%"
echo Current PATH prefix:
echo %PATH:~0,60%
node -v
call npm install
