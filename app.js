const fan = document.querySelector(".fan")
const blocks = document.querySelectorAll(".block")

fan.onmouseenter = ()=>{
    const color = Math.random() * 360
    blocks.forEach((b,i)=>{
        const angle = i * 10 -70
        const light = 10 + i * 5
        b.style.background = `hsl(${color}, 70%,${light}%)`
        b.style.transform = `rotate(${angle}deg)`
    

    })
}
fan.onmouseleave = ()=>{
     blocks.forEach((b)=>{
        b.style.transform = `rotate(0deg)`
    })
}