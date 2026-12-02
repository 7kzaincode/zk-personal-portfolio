import type { OutreachLetter } from '../components/OutreachPage';

const letter: OutreachLetter = {
  to: "the Aron team",
  subject: "Could I please please (please) come work with you at Aron?",
  greeting: "hey, I'm Zain.",
  video: "/video/aron.mp4",
  cutout: true,
  poster: "/video/aron.jpg",
  crop: [0.0644, 0.0028, 0.8642, 0.9972],
  // the second each line starts in the recording, taken from its transcript
  cues: [0, 1.5, 17.7, 24.9, 60.4, 88.3, 101.0, 111.9, 112.2],
  paragraphs: [
    "so I was looking into Aron, and from what I can tell, you guys are basically like the chief of staff for procurement teams. so that runs RFQs over email, chases suppliers for quotes, and checks the invoices against contracts. which I thought was quite interesting, because I spent roughly three years building the procurement system for an appliance contractor. so I figured I'd reach out.",
    "anyways, if you're seeing this, that means that you've seen my message. and like I said there, I'm a computer engineering student at [Waterloo](https://uwaterloo.ca/), and I'm looking for an internship from january to april.",
    "a little bit about me: that contractor was Kasperia, which is an appliance contractor based out of Vancouver. and honestly, I kind of just did it all there. some days I was working on internal tooling and software, and others I was literally carrying appliances up stairs. but the main thing I built them was their procurement system, which basically takes a project from the bid and the supplier quotes, all the way to the change orders and invoices. and that's the part that's closest to what you do, which is the supplier side. so every cost in it is a supplier's quote with the actual file attached, and there's an agent that goes and reads that file, and checks it against what somebody typed in, line by line. so the price, the freight, the tariff, all of it. and then a person only really has to look at what it flags.",
    "and then this past summer I was at [Leap Tools](https://www.leaptools.com/). and their main product is Roomvo, which is the thing you use when you're on a flooring store's website, and you upload a photo of your own room and it visualizes the new floor in it. I was on a small team there, where we worked on bespoke products. so I got to directly work with and talk to clients, which is pretty cool. and I also got the opportunity to lead my own project, which was their surface designer. and that basically lets shoppers design and visualize their own tile patterns right in the browser, instead of the legacy approach, which is where everything had to go through a server.",
    "and honestly, when I first got there, my team's setup was slightly ancient. so I ended up working on my own harness, which I eventually got the whole team onto. and I'd like to think that it sped everyone up. although maybe I'm giving myself a bit too much credit here. but I don't think anyone's switched back yet.",
    "so anyways, I think working at Aron would be really cool. and it's only four months, but I think I can get a lot of work done in that time. so if you're open to it, I'd really appreciate a quick chat, and you can book a time with me right below this, if you'd like.",
  ],
  signoff: ["Thank you.", "Zain"],
};

export default letter;
