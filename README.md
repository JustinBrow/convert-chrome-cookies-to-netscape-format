## convert-chrome-cookies-to-netscape-format

This is a very simple Deno JS script to convert the cookies you can copy/paste from Chrome's Application -> Storage -> Cookies, into the [Netscape cookies format](https://curl.haxx.se/docs/http-cookies.html) accepted by tools like `curl` and `yt-dlp`.

### Requirements
* [Deno](https://github.com/denoland/deno/releases)

### Usage
```
& .\deno.exe run --allow-read --allow-write .\convert-cookies.js C:\temp\cookies.txt
& .\yt-dlp.exe --config-location .\yt-dlp.conf https://www.youtube.com/watch?v=dQw4w9WgXcQ --cookies C:\temp\cookies.txt
```
### Reference/Inspiration  
https://github.com/dandv/convert-chrome-cookies-to-netscape-format
