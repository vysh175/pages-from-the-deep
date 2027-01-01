// The creative path: twelve chapters (one a month), a solo dive for each of the 53 weeks that touch 2027, and a pledge.
// Chapters run January to December. tasks and lines are one per row.
const CHAPTERS = [
{title:'Begin badly, on purpose',
essay:`You called this the year of showing up, not the year of being brilliant at it. That's the right way round. Most people who stop making things aren't short of talent. They're protecting themselves from being seen as a beginner.
So this month has one job: be a beginner in private, often, until it stops feeling like a verdict. Trackers have let you down halfway before, so there's nothing here to break. A missed day is just a day.`,
tasks:`Write morning pages three times in one week and notice what changes.
List five things you stopped making or doing, and roughly when you stopped.
Make one crochet row, one ugly drawing or one odd cake that nobody will ever see.
Write down the three people who first made you feel creative.
Choose one free hour a week that belongs only to you. Put a name on it.
Do one tiny "delusional" act: send the message, ask the question, apply anyway.`,
lines:`I'm allowed to be new at this.
Showing up counts before it looks like anything.
I can start small and still mean it.`},
{title:'Sack the critic',
essay:`There's a voice that reviews your work before you've made it. It sounds like good judgement. Usually it's an old sentence from someone else, on repeat.
You don't have to win an argument with it. Just learn its catchphrases. Once you can say "ah, that one again", it goes from being the narrator to being a noisy neighbour. This month you'll write its lines down, and answer a few of them.`,
tasks:`Catch five things the critic says this week, word for word.
Turn each one into a plain, kind, true sentence. Keep them where you'll see them.
Write about one old comment that still stings. Who said it, and were they qualified?
Ask one person who loves you what they think you're naturally good at.
Put on an outfit you love for no reason and go somewhere in it.
Show one unfinished thing to one safe person.`,
lines:`I don't have to earn a kind word from myself.
Being looked at isn't the same as being judged.
My taste is real, even while my skills catch up.`},
{title:'Make it with your body',
essay:`Ideas don't only live in your head. They turn up on walks, in the shower, between sets. If you've been sitting at a screen trying to think your way out of something, this month's answer is to move first and think after.
You've got a gym, a city full of hills and a body that knows some Bharatanatyam or wants to. Use them as thinking tools, not as a project to fix yourself.`,
tasks:`Take a twenty minute walk with one question and no headphones.
Learn or practise one Bharatanatyam step until it feels like yours.
Hold a handstand against a wall, or work on the kick up. Laugh at it.
Write down what you thought about during one workout.
Cook something entirely by smell, colour and touch.
Collect ten textures, colours or patterns you'd put in an outfit.`,
lines:`My body is where I live, not what I'm fixing.
I can move first and understand later.
Strong is a feeling before it's a look.`},
{title:'Go back for what you left',
essay:`Somewhere between being a child and being sensible, you put some things down. A colour you wore all the time. A thing you were always making. A confidence that didn't need evidence.
You also carry a whole country of cloth, food, festivals and stories with you. In the rooms you want to get into, that isn't a footnote. It's your point of view. This month, go back and pick some of it up.`,
tasks:`Describe your childhood bedroom in detail. What would that [[child|girl|boy]] ask you to do on Saturday?
Cook one dish from home and write down the story that comes with it.
Find one Indian textile, craft or designer you didn't know, and learn why it matters.
Make something eight year old you would have been thrilled by.
Ask [[an older relative|your mum]] for one story you've never heard.
Write half a page on what you see in fashion that other people miss.`,
lines:`Where I'm from is part of my talent.
I can pick up what I put down.
My point of view is not a detour.`},
{title:'Say what you feel, then make something',
essay:`Creative work runs on feeling, and feeling gets blocked when it's only allowed out in polite amounts. You don't have to be dramatic about it. You do have to be accurate.
Try making things straight out of a mood this month, before you've explained it. An angry playlist. A lonely photograph. A very smug loaf of bread.`,
tasks:`Make a playlist for a feeling you don't have a word for.
Take one photo a day for a week that shows your mood without a face in it.
Write an honest letter you won't send.
Bake, stitch or draw something while you're in a bad mood. Keep the evidence.
Notice what made you jealous this week. Write down what it's pointing at.
Tell one person how you really are.`,
lines:`I can feel it and still be fine.
My feelings are information, and sometimes material.
I don't need to tidy it up before I use it.`},
{title:'Guard your time',
essay:`Halfway point. By now you'll know what eats your days. Some of it is rent and shifts. Some of it is scrolling, rescuing people and redoing things that were already done.
Creative people aren't people with more time. They're people who've become a little bit rude about it. This month, find the leaks and plug just one of them properly.`,
tasks:`Have one evening with no scrolling, reading or watching. See what you reach for.
List everything you said yes to this week. Circle the real yeses.
Say one polite, short no.
Put your most important hour before anyone else's requests, twice this week.
Look back at January to May. Keep two habits, drop one, change one.
Finish one thing that's been 80% done for ages, then stop touching it.`,
lines:`My time is allowed to have a door.
Done is a gift to my future self.
I can disappoint someone and still be good.`},
{title:'Follow the envy, feel the fear',
essay:`Envy is embarrassing and very useful. It's a map drawn in bad handwriting. If someone's job, flat or outfit makes your stomach twist, something in there is yours to go after.
Fear does the same thing from the other side. It tends to stand guard outside the thing you want most. Go gently this month. You're not here to conquer anything, only to look at it with the light on.`,
tasks:`List three people you envy. Next to each, write the one thing they're doing that you aren't yet.
Take the smallest possible step towards one of those things.
Write down the worst that could happen if you aimed for a big fashion house. Then the most likely. Then the best.
Learn one basic money idea you've been avoiding, such as what an index fund is or how an ISA works.
Ask for help with something you've been quietly struggling with.
Do one thing badly in front of other people.`,
lines:`What I envy is often what I'm ready for.
I can be scared and still send it.
Wanting a lot is not a character flaw.`},
{title:'Play, and get luckier',
essay:`Luck likes a moving target. It can't find you in a room with the door shut. The fun part is that luck maxxing and play are almost the same thing: you try something with no guarantee, and you stay cheerful about the result.
This is the month to be a little ridiculous. Fifteen luck days is the plan. Count tries, not wins.`,
tasks:`Do five luck maxxing acts this week. Record the try, not the outcome.
Message someone whose job you'd love and ask one good, specific question.
Spend an hour making something with no possible use.
Go somewhere you'd never normally go and talk to one person.
Post one faceless thing on Instagram that's more you than usual.
Invent a silly challenge for a friend and do it together.`,
lines:`I make my luck by turning up where it lives.
I'm allowed to have fun before it's finished.
Somebody has to get it. It could be me.`},
{title:'Survive the no',
essay:`If you're applying, pitching or making things, you'll collect rejections. They hurt in the chest, not just the inbox, and pretending otherwise makes them last longer.
So feel it, properly and briefly. Then ask two questions. Is there anything here I can use? What's the next small thing I can make? A no is a fact about one door on one day. It isn't a review of you.`,
tasks:`Write down three rejections and what each one freed up or taught you.
Make a "no" ritual: tea, a walk, one song, then one next step.
Ask for feedback on one application or one piece of work.
Send something again that got turned down elsewhere.
Put together a folder of kind words people have said about you.
Mend something: a jumper, a friendship, a spreadsheet.`,
lines:`A no is about one door on one day.
I can be disappointed and still be on my way.
I keep what's useful and drop the rest.`},
{title:'Find your people, find your rooms',
essay:`Nobody makes a life alone, and you've said you want bigger rooms. Rooms are mostly made of people who were nervous on the way in.
Pay attention to who makes you braver and who makes you smaller. You don't need to fall out with anyone. Just move your chair a little closer to the first group.`,
tasks:`Name three people who make you braver. See or call one of them.
Notice who you always shrink around, and plan a shorter visit.
Go to one event, talk or meetup on your own. Stay for twenty minutes before you decide.
Ask someone in fashion, data or retail for a fifteen minute chat.
Celebrate someone else's win out loud.
Introduce yourself once this week as what you're becoming.`,
lines:`I belong in rooms I'm nervous about.
The right people like me at full volume.
I can be warm and still have edges.`},
{title:'Value the work, yours included',
essay:`Money and making things have an awkward friendship. It's easy to think that real creative people don't care about being paid, or that your work has to be perfect before you can charge a pound for it. Neither is true.
Look at what your skills are worth, what you need to live well, and what you'd make even if nobody paid. Those are three different lists, and it helps to have all three.`,
tasks:`Write three lists: what I'm paid for, what I could be paid for, what I'd do anyway.
Price one thing you make, honestly: materials, time and skill.
Walk into one Sheffield gift shop and study what they stock and why.
Practise saying your salary range or your price out loud until it's boring.
Look at one month of spending and mark what truly added to your life.
Finish one portfolio piece and show it to someone who could open a door.`,
lines:`My work has value before it's perfect.
I can care about the craft and the money.
I'm allowed to ask for what it's worth.`},
{title:'Look how far you swam',
essay:`You started with a beginner's page and some hope. Read it back now. Not to mark it, just to meet [[the you who wrote it|her|him]].
The point was never to become a different person by December. It was to spend a year in your own company and find out that you could be trusted there. Keep what worked. Let the rest dissolve. Whatever you make next, you already know how to begin.`,
tasks:`Open your January pages and write a reply.
List twenty things you made, tried or finished this year. Count the wonky ones.
Choose the three practices you're keeping for 2028.
Make one gift with your own hands.
Thank three people who helped, and tell them what they did.
Pick a word or a theme for next year, or decide not to have one.`,
lines:`I kept turning up, and it added up.
I trust myself with my own life.
I can begin again any day I like.`}
];

const PLEDGE = `I'm going to spend this year getting to know myself by making things, badly at first.
I'll empty my head on the page most mornings. I'll take myself somewhere interesting once a week, alone. I'll look back every Sunday, gently.
I'll miss days. I won't turn that into a story about who I am.
I'll sleep, eat, move and ask for help, because none of this works without a person to do it.`;

// name | what to do | cost
const DIVES = `The first look | Walk your own neighbourhood as if you're visiting it for the first time. Photograph five things you've never noticed. | Free
Glass and green | Sit in the Winter Garden for half an hour and sketch or describe one leaf properly. | Free
Gallery of one | Go to the Graves Gallery, choose a single painting and stay with it for ten whole minutes. | Free
Library roulette | In the library, take a book from a shelf you've never visited and read the first chapter there. | Free
Shop your wardrobe | Lay out everything you own in one colour family and build three outfits you've never worn. | Free
A date with yourself | It's nearly Valentine's. Cook your favourite thing, light a candle, dress up, play the good playlist. | Small spend
Metal and making | Spend an hour in the Millennium Gallery and look for the object with the best story. | Free
Window detective | Walk past ten shop windows and work out who each one is talking to. Take notes like a strategist. | Free
Botanical hour | Find the first signs of spring in the Botanical Gardens. Collect colours, not photos. | Free
Dance in the kitchen | Learn one short Bharatanatyam or folk sequence from a free video and perform it to the kettle. | Free
Fabric safari | Visit a fabric or charity shop and touch everything. Write down the names of five textures. | Free
River walk | Follow the Rivelin Valley trail and listen for how many different sounds the water makes. | Free
Old films, new eyes | Watch a film made before you were born and redesign one costume in it. | Free
Sunday best | Visit a market and buy nothing, or buy one beautiful fruit and draw it before you eat it. | Small spend
Home on a plate | Cook one dish from home from memory, without looking it up. | Small spend
Museum of small things | Go to Weston Park Museum and pick the object you'd rescue first. Write why. | Free
Colour hunt | Pick one colour and follow it across the city for an hour. Let it choose your turns. | Free
High up | Climb to the Bolehills or Meersbrook Park and watch the light change over the city. | Free
Words on walls | Walk Kelham Island for its street art. Make up a story that connects three pieces. | Free
Padley Gorge | Take the train to Grindleford and walk in the woods. Bring a snack and no agenda. | Small spend
Sound diary | Record ten ordinary sounds on your phone and arrange them into one minute. | Free
Antiques quarter | Wander the Abbeydale Road antique shops and find the thing with the strangest past. | Free
Sketch the strangers | Sit in a cafe window and draw only people's shoes, bags or hands. | Small spend
Golden hour | Go out an hour before sunset and photograph only shadows. | Free
Book by its cover | Choose three book covers that stop you. Work out exactly what the designer did. | Free
Halfway picnic | Have lunch alone in Endcliffe Park and write a letter to December. | Small spend
Night sky | Find a dark spot somewhere safe, or a window, and look up for fifteen minutes. | Free
Clay hour | Make something from air-dry clay with your eyes closed for the first five minutes. | Small spend
Stanage wind | Get up to Stanage Edge, or any high edge, and say something out loud to the view. | Small spend
Tourist day | Take a bus to a stop you've never used and see what's there. | Small spend
Perfume counter | Smell ten perfumes and write a one line character for each. | Free
Dress a story | Style an outfit for a character you've made up and go out as them. | Free
Living statue | Find a sculpture or public artwork you always walk past. Learn who made it. | Free
Flower school | Pick or buy three stems and arrange them five different ways. | Small spend
Play the fool | Do something you loved at nine: swings, hula hoop, bubbles, colouring in. | Free
Fashion archive | Spend an hour with a fashion house's archive online and trace one idea across the decades. | Free
Seconds, please | Go to a charity shop with one rule: find the best made thing in the room, whatever its size. | Free
Cemetery stories | Walk through the General Cemetery and notice which lives got a sentence and which got a page. | Free
Mending circle of one | Mend or alter one thing you own, and make the repair visible and pretty. | Free
Leaf ledger | Collect ten autumn leaves and arrange them as a colour palette for a collection. | Free
Artists at work | Find an open studio, maker's market or craft fair and ask one person how they started. | Free
Big room practice | Go into the poshest shop or hotel lobby you can find. Walk slowly. You belong there. | Free
Spooky craft | Make one thing for autumn with what's already in your flat. | Free
Matinee for one | See a film alone, in the daytime, in the good seats. | Small spend
Recipe detective | Recreate something you once ate and loved, by guesswork. | Small spend
Independent streets | Walk Sharrow Vale Road and decide which shop would stock your work. Write down why. | Free
Archive of you | Go through your camera roll and choose twelve pictures that tell the truth about this year. | Free
Concert in the dark | Lie down with the lights off and listen to one whole album. | Free
Festive lights | Walk through the city lights with a hot drink and notice what's lovely and what's just loud. | Small spend
Handmade afternoon | Make three cards or one gift. Put on the music you'd be embarrassed to share. | Small spend
Snow globe | Wrap up, go somewhere quiet outdoors and stand still for ten minutes. | Free
Cosy archaeology | Read this year's favourite entries in your comfiest spot with your favourite snack. | Free
One last look | Repeat the very first walk. See what you notice now. | Free`;
