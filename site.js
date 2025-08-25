
 //console.log("Hello, World!")
        // setTimeout(() => {
        //    const p = document.querySelector("p") 
        //     p.textContent = "Welcome to JavaScript!"
        // }, 3000)
        // setTimeout(() => {
        //     const h = document.querySelector("h1")
        //     h.textContent = "Cory"
        // }, 5000)
        setInterval(() => {
            const now = new Date()
            const p = document.querySelector("p") 
            p.textContent = now.getHours()
        },1000)
