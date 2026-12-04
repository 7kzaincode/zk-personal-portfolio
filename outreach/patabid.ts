import type { OutreachLetter } from '../components/OutreachPage';

const letter: OutreachLetter = {
  to: "the PataBid team",
  subject: "Could I please please (please) come work with you at PataBid?",
  greeting: "hey, I'm Zain.",
  video: "/video/patabid.mp4",
  cutout: true,
  poster: "/video/patabid.jpg",
  crop: [0.0807, 0.0, 0.8667, 1.0],
  // the second each line starts in the recording, taken from its transcript
  cues: [0, 0.9, 17.0, 23.6, 52.6, 78.5, 89.9, 99.6, 99.9],
  paragraphs: [
    "so I was looking into PataBid, and from what I can tell, you guys basically take a contractor's drawings and turn them into a priced estimate, with the supplier pricing pulled in live. and you're based out of Calgary, which is nice to see as a fellow Canadian. and interestingly enough, I spent about three years building something pretty similar for an appliance contractor. so I figured I'd reach out.",
    "anyways, if you're seeing this, that means that you've seen my email. and like I said there, I'm a computer engineering student at [Waterloo](https://uwaterloo.ca/), and I'm looking for an internship from january to april.",
    "a little bit about me: that contractor was Kasperia, which is an appliance contractor based out of Vancouver. and honestly, I kind of just did it all there. some days I was working on internal tooling and software, and others I was literally carrying appliances up stairs. but the main thing I built was their procurement system, which basically takes a project from the bid and the supplier quotes, all the way to change orders and invoices. and funny enough, since you guys work off drawings too, the first version of it actually did the same thing. so you'd load in the building's plans and draw each room right on top of them. and where it's at right now, every cost in it is a supplier's quote with the actual file attached, and there's an agent that goes and checks what somebody typed in against that file.",
    "and then this past summer I was at [Leap Tools](https://www.leaptools.com/). their main product is Roomvo, which is the thing you use when you're on a flooring store's website, and you upload a photo of your own room and it visualizes the new floor in it. I was on a small team there, where we worked on bespoke products. so I got to directly work with and talk to clients, which was pretty cool. I also got the opportunity to lead my own project, which was their surface designer. it basically lets shoppers design and visualize their own tile patterns right in the browser, instead of the legacy approach, where everything had to go through a server.",
    "honestly, when I first got there, my team's setup was slightly ancient, so I worked on my own harness, which I eventually got the whole team onto. I'd like to think it sped everyone up. although maybe I'm giving myself a little bit too much credit. but hey, I don't think anyone's switched back yet.",
    "so anyways, I think working at PataBid would be really cool. and it's only four months, but I think I could get a lot done in that time. so if you're open to it, I'd really appreciate a quick chat. you can book a time with me right below this, if you'd like.",
  ],
  signoff: ["Thank you.", "Zain"],
};

export default letter;
