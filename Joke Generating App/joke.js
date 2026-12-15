const joke = document.querySelector("#joke")
const btn = document.querySelector("#btn")

let jokes = [`Teacher: Why are you late?
Student: Because of the sign on the road.
Teacher: What sign?
Student: "School Ahead, Go Slow!" 😂`,

`Why did the computer go to the doctor?
Because it had a virus! 🤣`,

`Why do programmers prefer dark mode?
Because light attracts bugs! 🐛😂`,

`Teacher: Have you completed your homework?
Student: Yes, in my dreams! 😴`,

`Why did the mobile phone wear glasses?
Because it lost its contacts! 🤓`,

`Friend 1: Bro, are you intelligent?
Friend 2: Yes!
Friend 1: Prove it.
Friend 2: I'm friends with you! 🤣`,

`Teacher: Who knows everything?
Student: Google!
Teacher: Then why do you come to school?
Student: To get Wi-Fi! 😂`,

`Teacher: Make a sentence using "I".
Student: I is...
Teacher: It's "I am."
Student: Okay, I am the ninth letter of the alphabet! 🤣`,

`Why did the tomato turn red?
Because it saw the salad dressing! 🍅`,

`Friend: Do you have money?
Me: Yes.
Friend: Can you lend me some?
Me: No, I said I HAVE money, not that I SHARE money! 😂`,

`Why was the equal sign so humble?
Because it knew it wasn't less than or greater than anyone!`,

`Me: I'll sleep early tonight.
Also me at 3 AM: One last YouTube video! 😂`,

`I asked AI to make me rich.
It replied: "Please upgrade your lifestyle first!" 🤣`,

`Boss: Why are you sleeping at work?
Employee: I'm working on my dreams! 😂`,

`My relationship status?
Searching for Wi-Fi... 📶🤣`]

btn.addEventListener("click",()=>{
    const randomIndex=Math.floor(Math.random() * jokes.length)
    joke.innerText=jokes[randomIndex]
})
