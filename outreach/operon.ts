import type { OutreachLetter } from '../components/OutreachPage';

const letter: OutreachLetter = {
  to: "the Operon team",
  subject: "Could I please please (please) come work with you at Operon?",
  greeting: "hey, I'm Zain.",
  video: "/video/operon.mp4",
  cutout: true,
  poster: "/video/operon.jpg",
  crop: [0.0817, 0.0, 0.8667, 1.0],
  // the second each line starts in the recording, taken from its transcript
  cues: [0, 1.4, 27.2, 34.1, 64.2, 89.5, 100.7, 111.9, 112.2],
  paragraphs: [
    "so I was looking into Operon, and from what I can tell, you guys basically take a plant's engineering drawings, so all the pipes and pumps and valves, and actually read them. and then you connect each of those to everything else the plant knows about it, like the datasheets and the work orders. and the part that stood out to me is that every fact keeps a link back to where it came from, and a person still approves what goes out. which I thought was really interesting, because I spent about three years building a system around that same idea for an appliance contractor. so I figured I'd reach out.",
    "anyways, if you're seeing this, that means that you've seen my email. and like I said there, I'm a computer engineering student at [Waterloo](https://uwaterloo.ca/), and I'm looking for an internship from january to april.",
    "a little bit about me: that contractor was Kasperia, which is an appliance contractor based out of Vancouver. and honestly, I kind of just did it all there. some days I was working on internal tooling and software, and others I was literally carrying appliances up stairs. but the main thing I built was their procurement system, which basically takes a project from the bid and the supplier quotes, all the way to change orders and invoices. and funny enough, since you guys work off drawings too, the first version of it actually did the same thing. so you'd load in the building's plans and draw each room right on top of them. and where it's at right now, every cost in it is a supplier's quote with the actual file attached, and there's an agent that goes and checks what somebody typed in against that file.",
    "and then this past summer I was at [Leap Tools](https://www.leaptools.com/). their main product is Roomvo, which is the thing you use when you're on a flooring store's website, and you upload a photo of your own room and it visualizes the new floor in it. I was on a small team there, where we worked on bespoke products. so I got to directly work with and talk to clients, which was pretty cool. I also got the opportunity to lead my own project, which was their surface designer. it basically lets shoppers design and visualize their own tile patterns right in the browser, instead of the legacy approach, where everything had to go through a server.",
    "honestly, when I first got there, my team's setup was slightly ancient, so I worked on my own harness, which I eventually got the whole team onto. I'd like to think it sped everyone up. although maybe I'm giving myself a little bit too much credit. but hey, I don't think anyone's switched back yet.",
    "so anyways, I think working at Operon would be really cool. and it's only four months, but I think I could get a lot done in that time. so if you're open to it, I'd really appreciate a quick chat. you can book a time with me right below this, if you'd like.",
  ],
  signoff: ["Thank you.", "Zain"],
};

export default letter;
