import type { OutreachLetter } from '../components/OutreachPage';

const letter: OutreachLetter = {
  to: "the Unsiloed team",
  subject: "Could I please please (please) come work with you at Unsiloed?",
  greeting: "hey, I'm Zain.",
  video: "/video/unsiloed.mp4",
  cutout: true,
  poster: "/video/unsiloed.jpg",
  crop: [0.0971, 0.0, 0.8667, 1.0],
  // the second each line starts in the recording, taken from its transcript
  cues: [0, 1.2, 19.2, 26.5, 57.1, 81.0, 91.5, 102.9, 103.2],
  paragraphs: [
    "so I was looking into Unsiloed, and from what I can tell, you guys basically take messy documents, so PDFs, scanned forms, contracts, and turn them into data that AI agents can actually use. and every value is tied back to where it sits in the original document. which I thought was really interesting, because I spent about three years building a system around that same idea for an appliance contractor. so I figured I'd reach out.",
    "anyways, if you're seeing this, that means that you've seen my email. and like I said there, I'm a computer engineering student at [Waterloo](https://uwaterloo.ca/), and I'm looking for an internship from january to april.",
    "a little bit about me: that contractor was Kasperia, which is an appliance contractor based out of Vancouver. and honestly, I kind of just did it all there. some days I was working on internal tooling and software, and others I was literally carrying appliances up stairs. but the main thing I built was their procurement system, which basically takes a project from the bid and the supplier quotes, all the way to change orders and invoices. and the part that's closest to what you do is the checking. so every cost in it is a supplier's quote with the actual file attached, and there's an agent that goes and reads that file, and checks it against what somebody typed in, line by line. so the price, the freight, the tariff, all of it. and a person only has to look at what it flags.",
    "and then this past summer I was at [Leap Tools](https://www.leaptools.com/). their main product is Roomvo, which is the thing you use when you're on a flooring store's website, and you upload a photo of your own room and it visualizes the new floor in it. I was on a small team there, where we worked on bespoke products. so I got to directly work with and talk to clients, which was pretty cool. I also got the opportunity to lead my own project, which was their surface designer. it basically lets shoppers design and visualize their own tile patterns right in the browser, instead of the legacy approach, where everything had to go through a server.",
    "honestly, when I first got there, my team's setup was slightly ancient, so I worked on my own harness, which I eventually got the whole team onto. I'd like to think it sped everyone up. although maybe I'm giving myself a little bit too much credit. but hey, I don't think anyone's switched back yet.",
    "so anyways, I think working at Unsiloed would be really cool. and it's only four months, but I think I could get a lot done in that time. so if you're open to it, I'd really appreciate a quick chat. you can book a time with me right below this, if you'd like.",
  ],
  signoff: ["Thank you.", "Zain"],
};

export default letter;
