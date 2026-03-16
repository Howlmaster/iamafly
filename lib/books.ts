export interface Chapter {
  id: number;
  title: string;
  content: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  longDescription: string;
  price: string;
  priceUSD: number;
  genre: string;
  pages: number;
  coverGradient: string;
  coverFrom: string;
  coverTo: string;
  featured?: boolean;
  publishedAt: string;
  chapters: Chapter[];
}

export const books: Book[] = [
  {
    id: "the-weight-of-wings",
    title: "The Weight of Wings",
    author: "Mira Ashdown",
    description:
      "A fly cannot escape its nature. Neither can we escape ours — but perhaps we can find beauty in the struggle.",
    longDescription:
      "Born into misfortune and raised on bad luck, the protagonist discovers that every fallen moment is also a chance to rise. A poetic journey through loss, love, and the stubborn persistence of hope. This book speaks to everyone who has ever felt that the universe conspired against them — and found a reason to keep going anyway.",
    price: "0.008",
    priceUSD: 12.99,
    genre: "Literary Fiction",
    pages: 234,
    coverGradient: "from-violet-900 to-indigo-950",
    coverFrom: "#4c1d95",
    coverTo: "#1e1b4b",
    featured: true,
    publishedAt: "2024-01-15",
    chapters: [
      {
        id: 1,
        title: "The First Spill",
        content: `There is a particular kind of person who walks into a room and immediately knocks something over. Not out of clumsiness — or not only that — but because the room itself seems to rearrange its furniture the moment they cross the threshold.

I am that person.

I have been that person for as long as I can remember. When I was seven, I spilled a full glass of orange juice across my mother's wedding album. When I was twelve, I tripped on a perfectly flat sidewalk and broke my wrist the morning of the school play — a play I'd been rehearsing for six weeks. When I was nineteen, I drove three hundred miles to a job interview, arrived exactly on time, and was told the position had been filled the day before. Nobody had thought to call.

By the time I reached thirty, I had stopped counting the small catastrophes. They blurred together like rain on a windshield, individual drops indistinguishable from the flood.

But here is what nobody tells you about bad luck: it has a texture. A weight. You carry it the way flies carry the air — it is invisible and everywhere and it shapes every movement you make.

I did not choose to be a fly. But here I am, buzzing.`,
      },
      {
        id: 2,
        title: "What the Mud Knows",
        content: `My grandmother used to say that only the things that fall into the mud ever learn what the mud knows.

She meant it as comfort. I spent most of my childhood resenting the implication that I needed to fall quite so often in order to learn quite so much.

But she was onto something. There is a particular clarity that comes from hitting the bottom of things — a kind of brutal honesty that never visits the comfortable. When you have lost enough, you stop pretending. You stop performing optimism for an audience that isn't watching. You start seeing the world exactly as it is: indifferent, chaotic, occasionally beautiful.

The morning after I lost my apartment, I sat on a curb outside a coffee shop I couldn't afford and watched a woman drop her entire bag of groceries. Eggs everywhere. She stood very still for a moment, looking down at the mess, and then she laughed. Not a sad laugh or a give-up laugh. A genuinely delighted laugh, like the universe had told her a joke she'd been waiting to hear.

I didn't understand it then. I'm starting to now.`,
      },
      {
        id: 3,
        title: "The Fly's Perspective",
        content: `Here is something nobody considers when they swat at flies: the fly sees everything.

A fly's eye contains thousands of individual lenses. It sees in nearly every direction at once. While you see one room, the fly sees the room, the ceiling, the window, the street outside, the clouds above the street, all simultaneously. What looks like aimless buzzing is, from the fly's perspective, an overwhelming abundance of information.

I have thought about this a lot.

Being the person that bad things happen to means you develop a particular attention to detail. You learn to read rooms, to sense the wobble in a situation before it falls, to recognize the specific quality of light that precedes a disaster. You notice things the comfortable people miss because you cannot afford not to notice them.

This is not a blessing I would have chosen. But it is a blessing I have.

My therapist asked me once what I would trade away if I could — the bad luck or the hypervigilance that came with it. I sat with the question for a long time.

I still haven't answered her.`,
      },
      {
        id: 4,
        title: "Learning to Hover",
        content: `The last chapter of this book is not a resolution. I want to be honest with you about that.

I did not cure my bad luck. The universe did not decide, at some meaningful narrative moment, to redistribute its misfortunes more fairly. Things still go wrong for me with a regularity that my friends find both impressive and exhausting.

But something shifted, somewhere around the time I stopped waiting for my luck to change and started paying attention to what the bad luck was actually doing to me. Not what it was taking — I knew that inventory by heart — but what it was building.

Resilience is a word people use too easily. What I have is something more specific than resilience. It is the knowledge, deep in the body, that I have survived every single bad thing that has happened to me so far. That is one hundred percent of my disasters. A perfect record.

I am still here. I am still buzzing.

The weight of wings is real. But wings are also how you fly.`,
      },
    ],
  },
  {
    id: "seventeen-unlucky-stars",
    title: "Seventeen Unlucky Stars",
    author: "Callum Reyes",
    description:
      "Every star that fell seemed to land on him. A dark comedy about cosmic injustice and the people who survive it.",
    longDescription:
      "Seventeen times in one year, the protagonist is struck by bad luck that statistically should not be possible. From missed flights to inexplicable bee attacks, this dark comedy traces a man's journey from bewilderment to grudging acceptance to something that starts to look, oddly, like gratitude.",
    price: "0.007",
    priceUSD: 10.99,
    genre: "Dark Comedy",
    pages: 198,
    coverGradient: "from-slate-900 to-cyan-950",
    coverFrom: "#0f172a",
    coverTo: "#083344",
    featured: true,
    publishedAt: "2024-03-20",
    chapters: [
      {
        id: 1,
        title: "January: The Bee Incident",
        content: `I should explain, before anything else, that I am not an idiot.

This is relevant because the story I'm about to tell you will make me sound like one. But I am not. I have a postgraduate degree in applied mathematics. I have never once locked my keys in my car. I return library books on time. These are not the behaviors of an idiot.

So what happened in January was not a failure of intelligence. It was something else entirely — something that requires a different category than stupidity, one that scientists haven't fully named yet. Let's call it being cosmically selected.

The bee found me in a January that was, by all meteorological accounts, far too cold for bees. The hive, I was later told, should have been dormant. The bee had apparently not received this information. Nor had the seventeen friends it brought to my lunch.

I was eating a sandwich in a park. In January. In the cold. Alone. I had chosen this particular bench because it looked peaceful, which it was, right up until it wasn't.

My therapist says I have a gift for finding the one thing in any environment that is about to go wrong. She means this as an observation, not a compliment.

Seventeen bee stings later, sitting in urgent care with a nurse who was trying not to laugh, I began keeping the list.`,
      },
      {
        id: 2,
        title: "March: The Wedding Cake",
        content: `I was not involved in my cousin's wedding in any official capacity. I want to be clear about this. I was a guest. A peripheral guest. I was seated at table nine, which was not near the cake table, the dance floor, or the area where the photographer was stationed.

This should have made it impossible for me to be responsible for what happened to the wedding cake.

I have learned to stop using the word impossible.

The sequence of events was as follows: I stood up to go to the bathroom. I walked the most direct route. I did not see the small step. The small step saw me. I did not fall into the cake. The cake, responding to some principle of physics that I do not have the mathematics to explain, fell toward me. Three tiers. Royal icing. A fondant sculpture of the happy couple on top, which survived the fall entirely intact and landed right-side up on the floor, which everyone agreed was somehow the worst part.

My cousin has forgiven me. Mostly. She used the incident in her speech at their first anniversary dinner as "the moment we knew our marriage could survive anything."

I was not invited to the anniversary dinner.`,
      },
      {
        id: 3,
        title: "August: The Seventeenth Thing",
        content: `By August, I had seventeen items on the list.

I won't recount all of them here — the missed flights, the inexplicable parking tickets, the time a seagull stole my phone and dropped it into a fountain, the afternoon the ATM gave me someone else's cash and then refused to accept my claim that this had happened. Some of these stories are funny now. Some of them I'm still working through with a professional.

But seventeen is a specific number. I looked it up. In numerology — and I want to be clear that I have never previously consulted numerology for anything — seventeen is considered both unlucky and, paradoxically, a number of inner strength. It is associated with transformation. With people who have been tested.

I did not ask to be tested.

But here I was, seventeen incidents into the year, and something strange had happened: I was still standing. Not triumphantly. Not with any sense of narrative satisfaction. Just — upright. Still in possession of my postgraduate degree, my keys, and my library card.

Still, somehow, here.

I made myself a cup of tea and thought about that for a while.`,
      },
    ],
  },
  {
    id: "the-fly-on-the-wall",
    title: "The Fly on the Wall",
    author: "Yeva Novak",
    description:
      "Invisible to everyone, she watched the world fall apart — and rebuilt it one observation at a time.",
    longDescription:
      "When chronic illness and social anxiety made her invisible to the world, the narrator discovered the strange superpower of the overlooked: the ability to truly see. A quiet, devastating memoir about what you notice when nobody notices you.",
    price: "0.009",
    priceUSD: 14.99,
    genre: "Memoir",
    pages: 267,
    coverGradient: "from-rose-950 to-stone-900",
    coverFrom: "#4c0519",
    coverTo: "#1c1917",
    featured: true,
    publishedAt: "2023-11-08",
    chapters: [
      {
        id: 1,
        title: "The Art of Being Unseen",
        content: `There is a difference between being invisible and being ignored.

Ignored implies that someone looked and decided you weren't worth their attention. Invisible means they never looked at all. I spent years believing I was the former. It took me a long time to understand I was the latter — and longer still to realize that this was, in some strange way, a gift.

When you are invisible, you see everything.

I developed my condition at twenty-two, which is the age at which most people are becoming visible — to potential lovers, to employers, to the social world that suddenly opens up after the structured years of school. I was becoming invisible at the exact moment everyone else was coming into focus.

It was bad timing. Or good timing, depending on how you look at it.

I spent a lot of time in waiting rooms. In the backgrounds of parties I was too tired to leave early from. In coffee shops, nursing drinks I couldn't really afford, watching the room. I became a connoisseur of human behavior in the way that only the truly overlooked can be — not academically, not theoretically, but with the specificity of someone who has nothing to do but pay attention.

This book is what I noticed.`,
      },
      {
        id: 2,
        title: "What Suffering Teaches",
        content: `People say that suffering builds character. I used to find this offensive.

It seemed like something the comfortable say to the uncomfortable to avoid having to do anything about it. A way of reframing someone else's pain as a gift they didn't ask for, in order to excuse the fact that you didn't try to prevent it.

I still think that sometimes. But I also think there's something true buried under the cliché.

Suffering does not build character. That's not the right metaphor. Suffering strips away the layers of character you've constructed for other people. The performances you've rehearsed. The versions of yourself you present in different rooms to different audiences. When you are sick for long enough, too tired for performance, you find out who you actually are underneath.

Some people don't like what they find. I get that. But I think I got lucky — under all the performance, I found someone I could live with. Someone quiet, observant, more interested in watching people than impressing them. Someone who finds an unexpected pattern in a crowded room genuinely exciting.

She was always there. The illness just introduced us.`,
      },
      {
        id: 3,
        title: "The Wall",
        content: `The fly on the wall is not a passive creature.

I want to push back against the image — the idea of the observer as someone who simply witnesses, uninvolved, floating above events. That's not how it works. The act of noticing is not passive. Attention is a form of action.

When I watched people in those years of invisibility, I was not merely recording. I was understanding. Connecting. Building, in my own isolated way, a model of the world and how it worked — one that I could not have built through participation, only through watching.

The wall is not a barrier. It is a vantage point.

I don't wish my years of invisibility on anyone. I wouldn't choose them again if I could avoid them. But I also cannot honestly say that the person I became from watching the world would exist without the wall she stood against.

We are all, in some way, flies on the wall of our own lives. We are all watching something we cannot fully enter. The question is what we do with what we see.`,
      },
    ],
  },
  {
    id: "mud-and-miracles",
    title: "Mud and Miracles",
    author: "Dara Osei",
    description:
      "He had lost everything three times over. The fourth time, he stopped counting losses and started counting what remained.",
    longDescription:
      "A brutally honest account of serial failure — bankruptcy, heartbreak, exile — and the unexpected discovery that what cannot be taken from you is precisely what you need to build with. A story about the strange arithmetic of loss.",
    price: "0.008",
    priceUSD: 12.99,
    genre: "Personal Essay",
    pages: 189,
    coverGradient: "from-amber-950 to-stone-950",
    coverFrom: "#451a03",
    coverTo: "#0c0a09",
    featured: false,
    publishedAt: "2024-05-12",
    chapters: [
      {
        id: 1,
        title: "The Arithmetic of Loss",
        content: `I have been bankrupted once, heartbroken twice, and exiled from three cities I called home. This is not a record I recommend pursuing.

But here I am, and here you are, reading this — which means something. At minimum, it means both of us survived long enough to have this conversation. That is more than it sounds.

There is a particular kind of math that governs loss. Most people learn it gradually, the way you learn most things — a little at a time, spaced out enough to absorb each lesson before the next one arrives. I learned it in the compressed format. Several losses at once, overlapping, compounding.

What I discovered, in that compression, is that the arithmetic of loss works differently than the arithmetic of gain.

When you gain things, they add up — one more thing on top of the last, a growing pile. But when you lose things, something else happens. You don't just have less. You become different. Each loss restructures what remains. You are not a full cup with some water removed. You are a different container.

I did not understand this until the third time I lost everything. The first two times, I was too busy trying to refill the cup to notice the cup had changed shape.`,
      },
      {
        id: 2,
        title: "What Remains",
        content: `The question that saved me — and I use the word saved loosely; I mean more that it redirected my trajectory away from the edge — was not "what did I lose?" I knew that answer too well. It was "what could not be taken?"

I made a list. It was embarrassingly short at first.

The capacity to notice beauty. The specific laugh I have when something genuinely surprises me. The fact that I remember the names of people I meet. The way certain music still reaches me in the chest even in the worst months. The friendship of three people who had seen me at every version of terrible and called anyway.

Not much, on paper. Enough, in practice.

What I found, when I sat with this list, was that these were not things I had accidentally retained through the catastrophes. They were things the catastrophes had identified. Pressure reveals what is load-bearing. Disaster shows you what was structural.

Everything I had lost was real. I am not arguing it wasn't. But everything I retained was more real — in the sense that it had proven itself impossible to take.

You can build with that. It turns out you can build quite a lot.`,
      },
    ],
  },
  {
    id: "broken-compass",
    title: "Broken Compass",
    author: "Theo Marchetti",
    description:
      "The map said go north. The compass said everything is north. A story about being lost and learning to navigate without instruments.",
    longDescription:
      "After a series of wrong turns — literal and metaphorical — a travel writer discovers that the places you end up by accident are often more honest than the destinations you planned. A meditation on directionlessness as a form of freedom.",
    price: "0.006",
    priceUSD: 9.99,
    genre: "Travel Memoir",
    pages: 312,
    coverGradient: "from-emerald-950 to-teal-950",
    coverFrom: "#022c22",
    coverTo: "#042f2e",
    featured: false,
    publishedAt: "2023-09-30",
    chapters: [
      {
        id: 1,
        title: "All Roads Lead Elsewhere",
        content: `I have been a travel writer for fifteen years. I have visited forty-three countries. I have gotten lost in thirty-eight of them.

This is not, statistically, an unusual ratio for a travel writer. Getting lost is, in many ways, the job. What is unusual — what my editors have found both professionally useful and personally concerning — is that I get lost even when I know exactly where I'm going.

I don't mean this metaphorically, though it is also metaphorical. I mean that I can have a map, a compass, a working GPS, local knowledge, and a guide who grew up on these streets, and I will still end up somewhere that was not on any of the plans.

The first few times this happened, I called it bad luck. Then I called it a pattern. Now I call it a methodology.

What I have learned, in thirty-eight countries' worth of wrong turns, is that the place you end up by accident is almost always more interesting than the place you intended to reach. Itineraries are, by their nature, a list of places other people have already found worth visiting. Getting lost is a way of finding places no one has thought to put on a list yet.

My compass points in every direction. It turns out that's not a malfunction.`,
      },
      {
        id: 2,
        title: "The Unplanned City",
        content: `The city I love most in the world, I found because I took the wrong bus.

I won't name it here — partly to protect it, mostly because the name doesn't matter. What matters is what it felt like to turn a corner I wasn't supposed to turn and find something I wasn't supposed to find.

There was a market. There was a smell of bread and rain and something floral I still haven't identified. There was a man playing a stringed instrument I didn't recognize, sitting outside a building whose purpose I couldn't determine from the outside. There were children playing a game I didn't know the rules to, and their laughter was the specific frequency of laughter that means everyone is genuinely happy, not performing happiness for an audience.

I sat on a wall and watched for two hours. I missed my appointment. I missed my dinner reservation. I missed the thing I had come to this city to see.

I saw something better.

This is what I mean when I say the broken compass is a gift. Not that being lost is comfortable — it isn't. Not that the anxiety of not knowing where you are is pleasant — it isn't. But that the moments you arrive at by accident are often the moments you remember longest.

You cannot plan for what the plan doesn't know about.`,
      },
    ],
  },
  {
    id: "the-last-good-day",
    title: "The Last Good Day",
    author: "Seren Park",
    description:
      "She didn't know it was the last good day until the bad ones started. A story about grief, memory, and the ordinary moments we take for granted.",
    longDescription:
      "In precise, devastating detail, this novel reconstructs a single ordinary Tuesday — before everything changed — and examines what it means to lose the life you didn't know you were living. A book about grief, memory, and how we only recognize golden times in retrospect.",
    price: "0.009",
    priceUSD: 14.99,
    genre: "Contemporary Fiction",
    pages: 278,
    coverGradient: "from-sky-950 to-indigo-950",
    coverFrom: "#082f49",
    coverTo: "#1e1b4b",
    featured: false,
    publishedAt: "2024-02-28",
    chapters: [
      {
        id: 1,
        title: "Tuesday",
        content: `The last good day was a Tuesday.

I know this the way you know most important things: in retrospect, with the particular clarity that only grief provides. At the time it was simply a Tuesday — unremarkable in the way that all Tuesdays are unremarkable, which is to say completely.

I woke up at seven-fourteen. Not seven-fifteen, not seven. Seven-fourteen, because that is when my body woke, and because I remember it precisely in the way that you remember the exact moment before an accident: with the crystalline, useless accuracy of someone who had no idea they were about to need this information.

The coffee was good. I remember thinking this — a fleeting observation, not a savoring, not a conscious appreciation. Just: the coffee is good. And then I moved on, because why would you linger on good coffee when there are ordinary Tuesdays stretching out in every direction, full of future coffees, future good mornings?

I did not know to linger.

This book is about what I would have done differently on that Tuesday if I had known it was the last good one. It is also about why it is impossible to know, and why, if you somehow did know, it would change nothing — because the goodness of the day was partly its ordinariness, and if you tried to make it special, you would ruin the very thing that made it precious.

The last good day cannot be saved. Only remembered.`,
      },
      {
        id: 2,
        title: "The Ordinary Things",
        content: `I have been cataloguing ordinary things since the Tuesday.

Not as an exercise in grief, though it is that too. As a practice — a deliberate attention to the texture of unremarkable moments, because I know now what I didn't know then: that the unremarkable moments are the ones that matter most.

Here is what I catalogued this morning: the particular sound of rain on this specific window, different from any other window I've had. The warmth of the radiator on the left side of my body as I sat reading. The way my tea went from too hot to just right while I wasn't paying attention, which is the best way for tea to go from too hot to just right.

None of these things are extraordinary. All of them are irreplaceable.

The grief literature talks a lot about stages. About moving through things. What it doesn't talk about enough — what I've had to find my own language for — is the specific grief of ordinary things. The missing of Tuesday mornings. The missing of the particular way light fell through the kitchen window at a specific time in a specific season. The missing of things that were not special, which are the hardest to grieve because you don't have the vocabulary for them.

There is no ceremony for mourning a Tuesday.

I am making one up.`,
      },
      {
        id: 3,
        title: "After the Last Good Day",
        content: `The question I am most often asked, since I began talking and writing about this, is whether it gets better.

I understand why people ask. They are hoping for a certain answer, and they are hoping for it on behalf of themselves as much as on behalf of me. They want to know that the bad luck has an end, that the grief has a bottom, that somewhere in the future is another Tuesday that will eventually be recognized as good.

I will tell you what I've learned:

It doesn't get better in the way people mean when they say it gets better. The loss doesn't shrink. The Tuesday remains the last good one. The irreplaceable remains irreplaceable.

What happens instead is that you expand. Slowly, painfully, against your will — you grow large enough to contain the loss without being consumed by it. The grief is the same size. You are bigger.

And in that expansion, there is room for things you didn't expect. New Tuesdays. Different coffees. Other windows with other rain. None of them replacements for the ones you lost — replacements are a lie that grief sells you in the early stages — but additions. Strange, unexpected, sometimes-good additions to a life that you are still, despite everything, living.

You are still living. That is not a small thing.

It is, in fact, everything.`,
      },
    ],
  },
];

export function getBookById(id: string): Book | undefined {
  return books.find((b) => b.id === id);
}

export function getFeaturedBooks(): Book[] {
  return books.filter((b) => b.featured);
}
