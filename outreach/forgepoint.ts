import type { OutreachLetter } from '../components/OutreachPage';

const letter: OutreachLetter = {
  to: "the Forgepoint team",
  subject: "Could I please please (please) come work with you at Forgepoint?",
  greeting: "hey, I'm Zain.",
  video: "/video/forgepoint.mp4",
  cutout: true,
  poster: "/video/forgepoint.jpg",
  crop: [0.0702, 0.0, 0.8667, 1.0],
  // the second each line starts in the recording, taken from its transcript
  cues: [0, 1.4, 18.5, 25.6, 56.0, 80.7, 92.5, 103.1, 103.4],
  paragraphs: [
    "so I was looking into Forgepoint, and from what I can tell, you guys built Frank, who takes a manufacturer's RFQs and then turns them into quotes, while using each of the shop's own pricing rules, plus their approvals. which I thought was really interesting, because I spent roughly three years building the system an appliance contractor prices and quotes their jobs with. so I figured I'd reach out.",
    "anyways, if you're seeing this, that means that you've seen my email. and like I said there, I'm a computer engineering student at [Waterloo](https://uwaterloo.ca/), and I'm looking for an internship from january to april.",
    "a little bit about me: that contractor was Kasperia, which is an appliance contractor based out of Vancouver. and honestly, I kind of did it all there. some days I was working on internal tooling and software, and others I was literally carrying appliances up stairs. but the main thing I built for them was their procurement system, which basically takes a project from the bid and supplier quotes, all the way to the change orders and invoices. and the part that's closest to what you do is the supplier side. so every cost in it is a supplier's quote with the actual file attached, and then there's an agent that goes and reads that file, and checks it against what somebody typed in, line by line. so the price, the freight, the tariff, all of it. and a person only really has to look at what it flags.",
    "and then this past summer I was at [Leap Tools](https://www.leaptools.com/). and their main product is Roomvo, which is the thing that you use when you're on a flooring store's website, and then you upload a photo of your own room, and it visualizes the new floor in it. I was on a small team there, where we worked on bespoke products. so I got to directly work with and talk to clients, which is pretty cool. I also got the opportunity to lead my own project, which was their surface designer. and that basically lets shoppers design and visualize their own tile patterns right in the browser, instead of the legacy approach, where everything had to go through a server.",
    "and honestly, when I first got there, the team's setup was slightly ancient. so I worked on my own harness, which I eventually got the whole team onto. and I'd like to think that it's better than not. maybe I'm giving myself a bit too much credit here. but I don't think anyone's switched back yet.",
    "so hey, anyways, I think working at Forgepoint would be really cool. and it's only four months, but I think I could get a lot done in that time. so if you're open to it, I'd really appreciate a quick chat, and you can book a time with me right below this, if you'd like.",
  ],
  signoff: ["Thank you.", "Zain"],
};

export default letter;
