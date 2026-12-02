import type { OutreachLetter } from '../components/OutreachPage';

const letter: OutreachLetter = {
  to: "the Mandel team",
  subject: "Could I please please (please) come work with you at Mandel?",
  greeting: "hey, I'm Zain.",
  video: "/video/mandel.mp4",
  cutout: true,
  poster: "/video/mandel.jpg",
  crop: [0.0724, 0.0028, 0.8642, 0.9972],
  // the second each line starts in the recording, taken from its transcript
  cues: [0, 1.4, 19.8, 27.0, 62.1, 89.4, 102.5, 112.1, 112.4],
  paragraphs: [
    "so I was looking into Mandel, and from what I can tell, you guys basically sit on top of a manufacturer's email and run the whole sourcing side. so reading up on supplier emails, following up on orders, and flagging it when a confirmation or invoice doesn't match. which I thought was really interesting, because I spent roughly three years building the procurement system for an appliance contractor. so I figured I'd reach out.",
    "anyways, if you're seeing this, that means that you've seen my email. and like I said there, I'm a computer engineering student at [Waterloo](https://uwaterloo.ca/), and I'm looking for an internship from january to april.",
    "a little bit about me: that contractor was Kasperia, which is an appliance contractor based out of Vancouver. and honestly, I kind of just did it all there. some days I was working on internal tooling and software, and others I was literally carrying appliances up stairs. but the main thing I built for them was their procurement system, which basically takes a project from the bid and supplier quotes, all the way to the change orders and invoices. and the part that's closest to what you guys do is the supplier side. so every cost in it is a supplier's quote with the actual file attached. there's an agent that goes and reads that file, and checks it against what somebody typed in, line by line. so the price, the freight, the tariff, all of it. and a person only needs to look at what it flags.",
    "and then this past summer I was at [Leap Tools](https://www.leaptools.com/). and their main product is Roomvo, which is the thing that you use when you're on a flooring store's website, and you upload a photo of your own room and it visualizes the new floor in it. I was on a small team there, where we worked on bespoke products. so I got to directly work with and talk to clients, which is pretty cool. I also got the opportunity to lead my own project, which was their surface designer. and that's basically something that lets shoppers design and visualize their own tile patterns right in the browser, instead of the legacy approach, where everything had to go through a server.",
    "and honestly, when I first got there, my team's setup was slightly ancient. so I worked on my own harness, which I eventually got the whole team onto. and I'd like to think that it definitely sped everyone up. well, maybe I'm giving myself a bit too much credit here.",
    "but anyways, I think working at Mandel would be really cool. and it's only four months, but I think I could get a lot done in that time. so if you're open to it, I'd really appreciate a quick chat, and you can book a time with me right below this, if you'd like.",
  ],
  signoff: ["Thank you.", "Zain"],
};

export default letter;
