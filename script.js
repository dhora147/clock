var ctime=document.querySelector( '#ctime')

    setInterval(()=>{

        var dateobj = new Date()

        var hr,min,sec,status

        hr= dateobj.getHours()
        status = hr<=12 ? "AM" : "PM"
        hr = hr>12?hr%12:hr
        hr = hr<10 ? `0${hr}` : hr

        min = dateobj.getMinutes()
        min = min<10 ? `0${min}` : min
        sec = dateobj.getSeconds()
        sec = sec<10 ? `0${sec}` : sec

        ctime.innerHTML = `${hr}:${min}:${sec} ${status}`
        
    })