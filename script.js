let titleText="SECURE ARCHIVE"

let title=document.getElementById("title")

let i=0

function typeTitle(){

if(i<titleText.length){

title.innerHTML+=titleText.charAt(i)

i++

setTimeout(typeTitle,80)

}

}

typeTitle()

function startHack(){

let terminal=document.getElementById("terminal")

let status=document.getElementById("status")

let progress=document.getElementById("progress")

let pass=document.getElementById("password").value

let lines=[

"Connecting to secure server...",

"Bypassing firewall...",

"Decrypting password...",

"Accessing database...",

"Scanning security protocols..."

]

let line=0

function printLine(){

if(line<lines.length){

terminal.innerHTML+=lines[line]+"<br>"

line++

setTimeout(printLine,500)

}

else{

scan()

}

}

function scan(){

let percent=0

let interval=setInterval(()=>{

percent++

progress.style.width=percent+"%"

if(percent>=100){

clearInterval(interval)

if(pass==="сиська"){

status.innerText="ACCESS GRANTED"

status.className="granted"

setTimeout(()=>{

window.location="gallery.html"

},1500)

}

else{

status.innerText="ACCESS DENIED"

status.className="denied"

}

}

},20)

}

printLine()

}