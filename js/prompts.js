// Words in double square brackets change with the reader's choice: [[neutral|she|he]].
// Every prompt for 2027. Each month holds its non-Sunday prompts in date order, one per line.
// SUNDAYS holds 52 gentler ones, 3 January to 26 December.
// top/deep/glow are the water colours, line is the height of the surface, m is depth in metres.
const MONTHS = [
{name:'The Surface', about:'Arriving as you are', m:2, top:'#3fa3b0', deep:'#0a4459', glow:'#ffe3a8', line:.93, scene:['fish'],
p:`It's the first page. [[Describe yourself as you pick up the pen today: what you're carrying, what you're proud of, what you're tired of.|Describe the person holding the pen today: what she's carrying, what she's proud of, what she's tired of.|Describe the person holding the pen today: what he's carrying, what he's proud of, what he's tired of.]]
What did 2026 teach you that you never asked to learn?
What does "showing up" look like on a day when you have only 20% to give?
Name three things you do that nobody claps for. Clap for them here.
If your mind had a weather report this morning, what would it say? What's the forecast based on?
Which version of yourself do you perform most often, and for whom?
Write down a compliment you once brushed off. Now write what it would mean if it were simply true.
What do you reach for when you feel uncomfortable: your phone, food, work, people, sleep? What is it giving you?
Finish this five different ways: "I feel most like myself when..."
What are you pretending not to know?
Describe a normal Tuesday in the life you want. Keep it ordinary. What is the first thing you notice?
Which of your goals belong to you, and which did you borrow from someone else?
What's something you've become so used to that you forgot it was once a wish?
List what drained you this week and what filled you. What surprises you about the two lists?
When did you last change your mind about something that mattered? What did it take?
What are you quietly good at that wouldn't fit on a CV?
Think of a moment this month you handled better than last year's you would have. What was different inside you?
What does your inner critic sound like? Give it an age, an outfit and a job title.
What do you need more of that costs nothing?
If you trusted that you had enough time, what would you do slower?
Which five words would you choose for yourself? Which one is hardest to believe, and why?
What's a small promise you could keep to yourself today, so small it's almost silly?
Who do you become when you're hungry, tired or rushed? What does [[that version of you|she|he]] need from you?
What is one thing you'd like to stop apologising for?
Look around the room you're in. What does it say about the life you're living right now?
One month nearly done. What did you notice about yourself that you couldn't have seen on the 1st?`,
a:`Drink a full glass of water before your next scroll.
Say one honest "I'm not sure" instead of bluffing.
Reply to the message you've been avoiding, even in one line.
Put one thing back where it belongs.
Thank someone for something specific.
Take the longer route and look up.
Do one thing without your phone in the room.
Ask someone a question and don't interrupt the answer.
Go to bed fifteen minutes earlier.
Say your own name kindly when you make a mistake.`},

{name:'The Shallows', about:'Learning to be kind to yourself', m:12, top:'#45b0b8', deep:'#0c5069', glow:'#ffb7b0', line:1.12, scene:['grass','fish'],
p:`What's the kindest thing you've done for yourself in the last month? If nothing comes, what got in the way?
Write what you'd say to a close friend who was having your exact week. Then read it back as if it's for you.
Where did you learn that rest has to be earned?
What does your body do when someone is kind to you? Soften, tense, deflect?
Think of a mistake you still replay. What did you know then, and what do you only know now?
How do you like to be loved? How much of that do you offer yourself?
What would today look like if you weren't trying to prove anything?
Write a thank you note to a part of your body you usually criticise.
When you say "I should", whose voice is that?
What are you hard on yourself about that you'd find completely normal in someone else?
Describe a time you felt safe with another person. What exactly made it safe?
What's the difference between how you treat yourself after a win and after a loss?
What love have you received that didn't look like love at the time?
Which need of yours do you find embarrassing? What if it were just a need?
Write a permission slip. "I am allowed to..."
What did you love doing at nine years old? How much of it is still in your life?
When you feel you're falling behind, who are you racing?
What would "good enough" look like in the thing you're currently perfecting?
How do you talk to yourself in the mirror? Write the script, then edit one line.
What would change if you believed you were already worth looking after?
What comfort do you give other people easily and find hard to accept?
Name a feeling you judge yourself for having. What is it trying to protect?
What's one way you've abandoned yourself to keep the peace?
Write a love letter to the you who got through the hardest month of last year.`,
a:`Put your hand on your chest and take three slow breaths.
Accept one compliment with just "thank you".
Eat one meal sitting down, with nothing playing.
Swap one "I have to" for "I'm choosing to".
Wear something that makes you feel like you.
Tell someone you love them in your own words.
Stop one task while it's still good enough.
Stretch for two minutes before you sit back down.
Unfollow one account that makes you feel small.
Speak to yourself once today the way you'd speak to a friend.`},

{name:'Coral Garden', about:'Living in your body', m:25, top:'#2a8fa9', deep:'#0a4260', glow:'#ff8f6b', line:1.3, scene:['fish'],
p:`Scan from your scalp to your toes. Where are you holding something? If that spot could talk, what would it say?
When do you have the most energy in a day? What do you currently spend it on?
What does stress feel like in your body before your mind has noticed it?
Describe the best meal of your life using every sense except taste.
What does your body ask for that you regularly say "later" to?
When did you last feel strong? Where in your body did you feel it?
Which sounds calm you down? Which ones put you on edge? Where might that come from?
What did you learn about bodies growing up? What would you teach instead?
Write about a smell that takes you straight back somewhere.
How do you know when you're full: of food, of people, of noise?
What kind of movement feels like play and what kind feels like punishment?
What do your hands do all day? Write their diary entry.
How did you sleep this week? What were you still holding when you lay down?
Spring is starting. What in you is ready to grow, and what still needs more winter?
What does ease feel like? Describe the last time you had it, however short.
If your energy were money, where did you overspend this week?
What place makes your shoulders drop?
What does "looking good" mean to you when nobody else will see it?
When you're overwhelmed, do you speed up, shut down or get snappy? What helps you come back?
What's one thing your body did for you this week that you didn't notice until now?
What texture, colour and temperature is your mood right now?
Think of a dance, a run or a walk that changed your mood. What shifted, and when?
What would it be like to dress, eat and move for the person you already are?
What do you do when you have nothing to do? How does it feel after three minutes?
What boundary does your body wish you'd set?
List ten tiny pleasures available to you within a mile of home.
What has your body been through with you? Write to it like an old friend.`,
a:`Step outside within an hour of waking.
Unclench your jaw. Check again at noon.
Dance to one whole song.
Notice five things you can see and four you can hear.
Eat something colourful, slowly.
Walk without headphones for ten minutes.
Give someone a proper hug, if they'd like one.
Put the screen away thirty minutes before sleep.
Roll your shoulders every time you open a door.
Do one movement just because it feels nice.`},

{name:'Kelp Forest', about:'Roots: where you come from', m:40, top:'#4d8a70', deep:'#0c3634', glow:'#ffd27a', line:1.5, scene:['kelp','fish'],
p:`What's a family saying you grew up hearing? How has it shaped you?
Write about a kitchen from your childhood. Who's in it, and what are they doing?
Which parts of home did you bring with you to England? Which did you leave on purpose?
What were you praised for as a child? Do you still chase it?
What was never talked about in your family? How did you know not to ask?
Who taught you what love looks like? What did they teach without meaning to?
What does "home" mean to you now? Is it a place, a person, a smell, a language?
What did you believe about money before you ever earned any?
What role did you play in your family: the helper, the clever one, the peacemaker, the funny one? Who would you be without it?
Describe a tradition you want to keep. Describe one that can end with you.
What did your younger self need to hear on [[the hardest day|her hardest day|his hardest day]]? Say it [[now|to her now|to him now]].
Which of your strengths grew out of something that was difficult?
What's one belief about success you inherited? Does it still fit?
In which language do you dream, swear, pray or count? What does each one let you feel?
Who in your life saw you clearly when you were small? What did they see?
What did anger look like in your home? What does it look like in you?
What is a story you tell about yourself that started with somebody else?
Think of [[someone|a woman]] whose life made yours possible. What would you ask[[| her]]?
What did you have to grow up too quickly about?
What did you get to be wonderfully childish about?
If you could hand one thing down to someone who comes after you, what would it be?
What do you miss that you haven't said out loud?
Where do you feel you belong? Where are you still performing belonging?
Which rule from your childhood do you still obey without thinking?
What are you grateful to your younger self for doing, leaving or trying?
Draw your roots in words: five things that hold you steady when the current is strong.`,
a:`Message someone who knew you before you were ten.
Cook or eat something that tastes like home.
Listen to a song your family played.
Ask an older person for a story.
Say thank you to someone who taught you something.
Look at an old photo and say something kind to the [[child|girl|boy]] in it.
Use a word from your first language today.
Break one small rule that no longer makes sense.
Share a memory with somebody new.
Water something: a plant, a friendship, yourself.`},

{name:'The Blue Room', about:'Naming what you feel', m:90, top:'#1f74a4', deep:'#072d52', glow:'#a8e6ff', line:1.8, scene:['fish','bubbles'],
p:`Name your feeling right now with one word. Now find a more exact word. Now another.
Which emotion do you let people see? Which one do you hide behind it?
What is your sadness usually about, once you get past the first answer?
Write about the last time you cried, or wanted to. What was underneath?
What does anxiety tell you will happen? What has actually happened, most of the time?
When did you last feel envy? What does it tell you about what you want?
What does joy feel like in your body? Are you ever suspicious of it?
Think of a recent irritation. Which value of yours was being stepped on?
What feeling were you told was "too much"?
If your loneliness could ask for something specific, what would it ask for?
Separate a hard moment into three columns: what happened, what I told myself, what I felt.
What do you feel guilty about that isn't yours to carry?
How do you usually try to get rid of a feeling? What happens if you let it sit beside you for five minutes?
What are you grieving that isn't a death?
What emotion would you like to feel more often? When did it last visit?
Write from the point of view of your worry. What is it trying so hard to prevent?
What's the difference, for you, between being calm and being numb?
What makes you laugh until you can't breathe? When did that last happen?
Which feelings are allowed at work, and which do you take home?
What would your anger say if it knew it would be listened to politely?
Describe a feeling you had today as if it were a sea creature. How does it move?
When you're hurt, do you go quiet or go loud? What do you hope the other person will do?
What are you excited about that you've been playing down?
What thought keeps visiting? Write it down, then add "I'm noticing the thought that..." in front. What changes?
What helps you feel a feeling without becoming it?
Look back at this month. Which emotion did you get to know better?`,
a:`Name one feeling out loud, even to an empty room.
Ask someone "how are you, really?" and wait.
Let one wave of irritation pass before you answer.
Laugh at something on purpose.
Tell someone what you need instead of hinting.
Write a worry down and set it a time to come back.
Sit with a cup of something warm and do only that.
Notice one good moment and stay in it for ten seconds more.
Say "that hurt" or "that helped" to someone safe.
Give a feeling a silly name.`},

{name:'Twilight Zone', about:'Spotting your patterns', m:400, top:'#1d4c7e', deep:'#04162b', glow:'#c6b6ff', line:2.2, scene:['jelly','bubbles'],
p:`What situation keeps turning up in your life wearing different clothes?
What's your earliest sign that you're about to overcommit?
Describe your last argument as a neutral observer with a notebook.
What do you procrastinate on, and what feeling are you actually avoiding?
When you get triggered, how old do you feel?
Which habit have you outgrown but still keep for comfort?
What do you do to be liked? What does it cost you?
Write out one of your "if... then" rules, such as "if I say no, then they'll leave". How true has it been?
What kind of people do you find yourself drawn to? What does each kind give you?
When things go well, do you relax or wait for the catch?
What is your favourite excuse? What would it say if it were honest?
What do you do in the first ten minutes after bad news?
Where do you ask for permission when you could simply decide?
Which thought patterns visit you most: all or nothing, mind reading, catastrophising, comparing? Catch one from this week.
What advice do you give everyone and rarely take?
What's a pattern you've already broken? How did you do it?
When you feel rejected, what story do you tell? Write two other stories that fit the same facts.
What do you need to hear when you start spiralling? Write it somewhere you'll find it.
What are you tolerating?
Who gets the best of you and who gets the leftovers? Is that the right way round?
What does your perfectionism protect you from?
Notice one thing you did on autopilot today. Would you choose it if you were awake to it?
Halfway soon. What has the first half of the year shown you about what you want?
What's something you used to find hard that you now do without thinking?
If you changed just one pattern by December, which one would move everything else?
You're halfway through the year. Write to the you of 1 January and [[say what you|tell her what she|tell him what he]] got right.`,
a:`Pause for one breath before you say yes.
Do the task you've been dodging for just five minutes.
Ask "what else could this mean?" once today.
Say no to one small thing without a long reason.
Notice one comparison and let it float off.
Finish something you left half done.
Change one tiny routine: a new seat, a new street, a new mug.
Admit one thing you got wrong, without the "but".
Put your phone in another room for an hour.
Catch yourself doing something well and say so.`},

{name:'The Quiet Deep', about:'Meeting the parts you hide', m:1200, top:'#10294a', deep:'#01060e', glow:'#ffd58f', line:2.6, scene:['plankton'],
p:`You're at the deepest part of the year, so go only as far as feels safe. What would help you feel held while you write this month?
What part of you do you hope nobody notices? What does it need?
What trait in other people irritates you most? Where might it live in you?
When have you been the difficult one in someone else's story?
What are you afraid people would say if they really knew you? What would someone who loves you say back?
Write about something you wanted and were embarrassed to want.
What truth have you been softening for other people?
Which fear makes your decisions for you more than you'd like?
What do you envy in someone close to you? Could it be a map?
If shame had a chair in the room, what would you say to it?
What would you do if disappointing people didn't scare you?
What did you once do to survive a hard time that you can now gently stop doing?
Where are you more powerful than you admit?
What is one thing you've never been thanked for? Write the thank you.
What are you still angry about? What would feel fair?
Which part of you works the hardest to keep you safe? Introduce yourself to it.
When did you last surprise yourself with your own strength?
What would you attempt if it were allowed to go badly?
What have you been calling laziness that might be exhaustion, fear or boredom?
What does your jealousy, pettiness or pride look like on a small scale? Can you find it a little funny?
What do you need to forgive yourself for so you can stop paying for it?
In the dark, creatures make their own light. What is yours?
What secret strength came out of a year you'd never choose again?
Who are you when no one needs anything from you?
What's a hard conversation you've been having only in your head? Write the first two sentences.
What did you find down here this month that you thought would be worse?
Write one true sentence about yourself that you couldn't have written in January.`,
a:`Tell the truth about something small.
Light a candle or a lamp and sit for three minutes.
Own one thing you'd normally explain away.
Give someone the benefit of the doubt.
Rest before you're exhausted.
Do one brave thing that takes under a minute.
Ask for help with something you could technically do alone.
Say sorry properly, or decide you don't owe one.
Leave one thing unsaid that doesn't need saying.
Do something kind and tell nobody.`},

{name:'The Glow', about:'Play, joy and wanting things', m:900, top:'#14365c', deep:'#020a17', glow:'#6ff2dc', line:2.3, scene:['plankton','jelly'],
p:`What makes you lose track of time?
List twenty things you want. Big, silly, expensive, free. Don't edit.
What would your ideal day off look like if nobody asked what you did with it?
What did you find beautiful today?
If you had a year of fearless energy, what would you make?
What do you do just for you, with no plan to post it?
Describe your sense of style as if it were a film. What's the opening shot?
What's the most alive you've felt this year so far?
When does your sense of humour come out? Who brings it?
What's a "delusional" dream you secretly think is possible?
Which colour are you this week? Why that one?
What are you curious about that has nothing to do with your career?
Write about a place you haven't been yet as if you're already there.
What compliment do you wish someone would give you? Give it.
What made you smile today that you nearly missed?
What would you wear, eat, listen to and say if you were entertaining only yourself?
Which friend makes you feel lighter? What is it about them?
What luck have you already had? Make a list and count it.
What creative thing would you do badly and happily?
What's something you find easy that other people find impressive?
Where do you hold back your enthusiasm? What would happen if you didn't?
Invent a small holiday for yourself. What's its name and how is it celebrated?
What did you enjoy this month that you'd like to repeat on purpose?
Describe a future morning in a home you love. What can you hear?
What song is this season of your life? What does it know about you?
What do you want more of in September: wonder, rest, risk or company?`,
a:`Do something badly for fun.
Send someone a memory that made you laugh.
Wear the good thing on an ordinary day.
Take a photo of something beautiful and keep it to yourself.
Say yes to something slightly silly.
Give a genuine compliment to a stranger.
Make your lunch look lovely.
Ask for something you'd normally assume is a no.
Spend ten minutes making something.
Be openly excited about one thing.`},

{name:'The Shipwreck', about:'Letting go', m:300, top:'#3c6f7c', deep:'#0a2733', glow:'#ffcf9a', line:2, scene:['wreck','fish'],
p:`What are you ready to stop carrying?
Write about a version of your life that didn't happen. What did you love about it?
Who do you miss, and what do you miss about who you were with them?
What ending turned out to be a kindness?
What grudge is heavier than the thing that caused it?
Forgiveness isn't saying it was fine. With that in mind, is there something you're ready to put down?
What object do you keep that holds a story? Tell the story.
What expectation of yourself has expired?
What rejection still stings? What did it make room for?
Which friendship has changed shape? Can you let it be its new shape?
What did you used to believe you couldn't live without?
What would you say in a letter you'll never send?
What are you still trying to win that's already over?
What have you learnt about how you say goodbye?
What could you do with the energy you spend on regret?
Name something that broke and became more interesting.
What did you lose this year? What did you find near it?
Which old identity are you ready to retire? Give it a proper send-off.
What apology are you waiting for? Who would you be if it never came?
What can you control about the thing that's worrying you? What can't you?
Autumn lets go without a speech. What could you let go of quietly?
What do you want to remember about this season, even the hard parts?
What did you hold on to that you're glad you held on to?
What does peace look like in practice, on a weekday, for you?
If you travelled lighter from today, what would you leave on the shore?
What space has opened up in you this month? What would you like to live there?`,
a:`Delete ten photos or emails you don't need.
Give away one thing you no longer use.
Let somebody else have the last word.
Say "that was then" out loud, once.
Close a tab, a loop or a cupboard.
Wish someone well in your head.
Leave one mistake uncorrected if it doesn't matter.
Put a worry down for an hour.
Unsubscribe from something.
Let today's plan change without a fight.`},

{name:'Warm Currents', about:'The people around you', m:60, top:'#2a809a', deep:'#07334a', glow:'#ffa98c', line:1.6, scene:['fish'],
p:`Who are the five people who shape your days? How do you feel after time with each?
How do you behave when you feel really listened to?
What do you find hard to ask for in love?
When did you last repair something with someone? How did it go?
Where do you say yes while your stomach says no?
What kind of friend are you? What would your friends say?
What boundary would make you kinder?
Describe someone you admire. Which of their qualities do you already have the seed of?
How do you act when you feel left out?
What makes you trust someone? What makes you stop?
What do you wish people understood about you without your having to explain?
What was the last thing you misunderstood about someone?
Who have you been meaning to thank? Write it here first, then decide.
How do you like to be comforted? Have you told anyone?
What do you do with other people's moods? Which ones do you absorb?
What does a healthy disagreement look like to you?
Who knew you this year in a way you didn't expect?
How are you different in a group from how you are one to one?
What would you like your partner, or the people closest to you, to know this week?
What do you bring into a room?
Which relationship needs more of your time, and which needs less of your worry?
What's a kindness you received that changed your day? How could you pass it on?
When do you feel lonely even in company? What's missing?
What kind of rooms do you want to be in next year? Who's in them?
How has someone loved you this month in their own odd way?
What have people taught you this month about yourself?`,
a:`Put your phone face down while someone is talking.
Send a voice note instead of a like.
Remember one detail and ask about it later.
Say what you appreciate about someone to their face.
Invite someone who might not expect it.
Hold one boundary politely.
Let someone help you.
Listen without fixing.
Introduce two people who'd like each other.
Be the first to say hello.`},

{name:'The Ascent', about:'Courage and direction', m:25, top:'#3190b0', deep:'#083d58', glow:'#fff0b8', line:1.35, scene:['bubbles','fish'],
p:`What matters most to you? Choose five values, then circle the one you lived this week.
What would you like to be known for by ten people, not ten thousand?
What's the bravest thing you did this year?
What does work need to give you besides money?
Where are you playing small? Who does it help?
Picture yourself at 80, telling a story about this year. Which one do you tell?
What would you do next if you knew nobody would understand it at first?
What have you learnt about how you handle rejection?
What kind of tired is worth it?
What does being a better person mean to you now? Has the meaning changed since January?
What skill did you grow this year? What did being a beginner feel like?
What's one decision you've been postponing? What do you already know?
What would you do with your days if your worth weren't measured by output?
What problem in the world bothers you personally? What small corner of it could be yours?
When do you feel proud without needing a witness?
What does "enough" look like in money, success and recognition?
What advice would the you of five years from now give you this evening?
What are you building, brick by brick, that nobody can see yet?
What did you try this year that didn't work? What did it cost, and what did it give?
Who are you becoming? Write three sentences that start with "I'm someone who..."
What would it look like to take yourself seriously and still have fun?
What opportunity did you make for yourself this year?
Where do you still wait to feel ready?
What risk would you regret not taking?
What gives your life meaning on an ordinary day?
You're almost back at the surface. What do you see up there that you want to swim towards?`,
a:`Do the scariest small task first.
Tell someone about a goal without shrinking it.
Spend fifteen minutes on the thing you say matters most.
Ask one question in a room where you'd normally stay quiet.
Keep a promise to yourself before noon.
Stand up for somebody, even gently.
Learn one thing and teach it to someone.
Share your work with one person.
Choose the honest answer over the smooth one.
Take one step without having the whole plan.`},

{name:'Above Water', about:'Coming home to yourself', m:1, top:'#5797a6', deep:'#0b3a4e', glow:'#fff3d6', line:.9, scene:['fish','snow'],
p:`It's the last month. What do you want to feel by the 31st, and what would help?
What are ten good things that happened this year? Include at least three tiny ones.
What did you worry about this year that never happened?
Who did you become that you didn't plan to?
What was your hardest day this year? How did you get to the next one?
Which habit are you proudest of?
What are you glad you said? What are you glad you didn't?
What does a gentle December look like for you? What can you say no to?
Which person made your year better? How will you let them know?
What did you forgive this year?
What place will always remind you of 2027?
What do you understand about your mind now that you didn't before?
When were you kindest this year? When was it hardest to be kind?
What surprised you about your own company?
What did you stop doing that you don't miss at all?
Which photo from this year tells the truest story? What's happening outside the frame?
What does celebration mean to you when it isn't for show?
What did love look like this year?
What's one thing you'd do differently, said without blame?
What are you still unsure about? Can you let it come with you into next year?
What's the best gift you gave yourself this year?
It's Christmas Day. Who or what are you holding close, near or far? Describe this day so you can come back to it.
Read one entry from January. What would you like to say back[[| to her| to him]]?
What do you want to carry into 2028, and what stays here in the water?
What did "the year of showing up" turn out to mean?
Describe yourself again in five words. Compare them with January's.
It's the last page. Write to the [[you|woman|man]] who opened the first one. [[Say who you|Tell her who she|Tell him who he]] turned into, one day at a time.`,
a:`Write a card or a message with one real sentence in it.
Leave some space in the day unplanned.
Give something that isn't a thing.
Check in on someone who might find this month hard.
Say no to one invitation kindly.
Enjoy the lights. Actually stop and look.
Thank yourself for something from this year.
Let it be imperfect and warm.
Share your food.
Go gently with yourself and with everyone in the queue.`}
];

const SUNDAYS = `A soft one today. What would make this Sunday feel like a deep breath?
Rest check: what kind of tired are you? Body, mind, heart, people or screen?
What was the best five minutes of your week?
Write only three lines today: something you felt, something you learnt, something you'll let go.
How were you a little better this week than last? Small counts double.
What can wait until Monday? Write it here and leave it here.
It's Valentine's Day. Write yourself the card you'd love to open.
What did you do this week that the you of a year ago would be amazed by?
Look out of a window for two minutes. Then write what you saw, not what you thought.
Which conversation from this week is still with you?
What did you need this week that you didn't ask for?
List everything that went right this week, including the boring things.
What's one thing you want to feel next week? What could make room for it?
Describe today as if you were writing a postcard.
Which moment this week made you feel looked after?
What drained you this week that you can do 10% less of?
What's blooming in your life at the moment, even a little?
What did you enjoy this week without taking a photo?
Write a list of small comforts for the next hard day. Keep it where you'll find it.
What were you kind about this week?
No big questions. What did you eat, hear, see and wear today?
What's taking up space in your head? Empty it all here, in any order.
What did your week need more of: quiet, people, movement or sleep?
What are you looking forward to, however small?
Which part of your routine is really working for you?
Who crossed your mind this week? Why them?
What did you handle well this week that nobody saw?
If this week were a chapter, what would it be called?
What could you do today slowly, just for the pleasure of it?
What was heavy this week, and who or what helped you hold it?
What made you feel at home this week?
Tidy one corner of your mind: what's finished, what's ongoing, what isn't yours?
What did you laugh about this week?
Write down one thing you're proud of and resist adding a "but".
What would a friend say you needed this weekend?
What has summer given you so far?
What did you learn about your limits this week?
Three words for last week. Three words for next week.
What ordinary thing would you miss if it disappeared?
What did you let go of this week, even slightly?
What's one thing you can forgive from the past seven days?
Where did you find quiet this week?
Who did you show up for this week? Did you show up for yourself too?
It's Halloween. What used to scare you that no longer does?
What felt warm this week?
What's one thing you'd like to do differently next week, and one you'd keep exactly as it is?
How did you rest this week? Did it work?
What are you thankful for that you've never written down before?
December is loud. What is your quietest wish?
What have you done enough of this year? Say it: "I've done enough of..."
Who do you want to sit beside this week, and what will you talk about?
The last Sunday of the year. What are you resting from, and what are you resting for?`;

const HEAVY = `You don't have to write well today. What is one true sentence about right now?
What is the smallest thing that would make the next hour easier?
Who could you be a bit sad next to? Could you message them?
What would you take off today's list if you were ill? You're allowed to take it off anyway.
Name three things you can see, two you can touch and one you can hear.
What has helped before, even a tiny bit?
Write down what's hurting, and then write "and I'm still here".
What do you need to hear? Write it to yourself in your kindest voice.`;

const DEEPER = `Where do you feel that in your body?
What's underneath that?
And what did you need in that moment?
What would you say to a friend who wrote this?
Is that a fact, or a feeling that sounds like one?
When have you felt this before?
What's the part you nearly left out?
What does this say about what matters to you?
If you knew the answer, what would it be?
What would one kind next step look like?`;
