// Words that set something off. Plain lists, so anyone can add to them.
(function (root) {
  const SOUNDS = {
    bleep: 'fuck, fucks, fucked, fucker, fuckers, fucking, fuckin, fck, fucked up, motherfucker, motherfucking, mf, shit, shits, shitty, shitting, shitshow, bullshit, horseshit, dipshit, holy shit, bitch, bitches, bitching, bitchy, ass, asses, asshole, assholes, arse, arsehole, dumbass, jackass, badass, smartass, half assed, damn, damned, damnit, dammit, goddamn, goddamnit, crap, crappy, piss, pissed, pissed off, dick, dickhead, dicks, prick, bastard, bastards, douche, douchebag, bollocks, bugger, wanker, twat, bloody hell, what the hell, go to hell, wtf, wth, stfu, gtfo, omfg, af, tf, bs, screw you, son of a bitch',
    fah: 'fah, faah, fahh, faahh, fa, faa, fah you',
    bruh: 'bruh, bro, bruv, brah, dude, seriously, are you serious, you serious, be so for real, bffr, come on man, not again, sigh, smh, ffs, really now, no way bro',
    boom: 'boom, kaboom, explosion, explode, exploded, bomb, mind blown, mind blowing, bombshell, plot twist, drop the bass, mic drop, dynamite, blew up, blows up, demolished, wrecked, destroyed, sus, sussy, dun dun dun, betrayal, exposed, caught in 4k, called it, checkmate, gigachad, sigma',
    fail: 'fail, failed, failing, failure, epic fail, womp, womp womp, oof, big oof, flop, flopped, yikes, rejected, unfortunately, we regret to inform you, sad trombone, my bad, whoops, oopsie, fumbled, l, massive l, took an l, skill issue, not selected, better luck next time, overcooked, struck out, blew it, face plant, disappointed, disappointing',
    cash: 'money, cash, paid, payday, paycheck, salary, raise, bonus, rich, wealthy, profit, revenue, invoice, refund, discount, sale, bargain, venmo, bitcoin, crypto, stonks, stocks, investment, investor, funding, millionaire, billionaire, jackpot, lottery, bank, broke, rent, tax, taxes, expensive, dollars, bucks, tip, tuition, ka ching, cha ching, price, budget, side hustle',
    scratch: 'wait what, hold on, hold up, excuse me, wait a minute, wait a second, say what, come again, pardon, huh, back up, rewind, scratch that, never mind, nevermind, nvm, on second thought, actually no, plot hole, record scratch, freeze frame, you may be wondering, stop right there, not so fast, pause, objection',
    crickets: 'awkward, awkward silence, crickets, no reply, no response, left on read, ghosted, ghosting, seen, tumbleweed, anyone, hello anyone, anybody, silence, no comment, tough crowd, dead chat, still waiting, any update, any updates, following up, just checking in, circling back, bumping this',
    rimshot: 'lol, lmao, lmfao, rofl, jk, just kidding, haha, hahaha, hehe, get it, pun intended, no pun intended, dad joke, joke, punchline, ba dum tss, badum tss, im hilarious, comedy, comedian, thats what she said, kidding, xd, im here all week, knee slapper, joking, stand up comedy, banter, roasted',
    horn: 'lets go, lets gooo, lfg, hype, hyped, lit, litty, w, huge w, massive w, big w, winning, champion, champions, undefeated, goat, the goat, legend, legendary, epic, mlg, no scope, party, party time, turn up, woohoo, woo, wooo, yeet, poggers, pog, slay, slayed, clutch, victory lap, weekend, its friday, friday night, game day, world cup',
    ding: 'idea, i have an idea, great idea, eureka, aha, solved, figured it out, got it, correct, exactly, bingo, lightbulb, noted, done, completed, finished, fixed, order up, ding, ding ding ding, approved, accepted, right answer, thats it, makes sense, i see, oh i get it, genius',
    fart: 'fart, farts, farted, farting, toot, stinky, smelly, gassy, beans, burrito, taco bell, chipotle, diarrhea, poop, pooped, poopy, bathroom, toilet, whoopee cushion, passed gas, constipated, ate too much, lactose intolerant',
    knock: 'knock knock, whos there, open up, anybody home, anyone home, delivery, doordash, uber eats, package, housekeeping, landlord, neighbor, neighbour, im outside, im here, open the door, front door, im at the door',
    buzzer: 'wrong, incorrect, nope, denied, error, invalid, false, not allowed, forbidden, access denied, blocked, 404, crash, crashed, bug, broken, out of order, sold out, expired, declined, cancelled, canceled, absolutely not, hard pass, hard no, no thanks, nah, never, veto, disqualified',
    siren: 'police, cops, cop, 911, emergency, arrested, arrest, jail, prison, lawsuit, sued, lawyer, illegal, crime, criminal, stolen, robbed, thief, fbi, cia, irs, fire drill, firefighter, evacuate, danger, dangerous, warning, red flag, red flags, alert, busted, speeding ticket, bail, snitch, guilty, wanted',
    thunder: 'thunder, thunderstorm, lightning, storm, stormy, hurricane, tornado, dun dun, doom, doomed, evil, villain, curse, cursed, haunted, haunting, ghost, ghosts, vampire, witch, demon, demons, frankenstein, dracula, halloween, spooky, creepy, apocalypse, it begins, muahaha, mwahaha, revenge, wrath, vengeance, mother in law, dark and stormy night, finals week',
    gong: 'wisdom, zen, meditate, meditation, namaste, enlightenment, inner peace, breathe, deep breath, yoga, monk, ancient, prophecy, kung fu, sensei, master, dojo, ninja, samurai, dinner time, dinner is ready, enough, silence please, the end, fin, finish him, round one',
    sparkle: 'magic, magical, sparkle, sparkles, sparkly, glitter, fairy, unicorn, princess, wish, wishes, dream, dreams, dreamy, enchanted, abracadabra, ta da, tada, voila, stars, starry, shooting star, beautiful, gorgeous, stunning, pretty, cute, adorable, aesthetic, glow up, glowing, manifest, manifesting, miracle, angel, heaven, heavenly, crush, soulmate, wedding, engaged, bride, proposal, i do',
    laser: 'laser, lasers, pew, pew pew, alien, aliens, ufo, space, spaceship, rocket, nasa, mars, robot, robots, ai, chatgpt, claude, artificial intelligence, matrix, hacker, hacked, cyber, future, time machine, teleport, lightsaber, galaxy, area 51, simulation, glitch, quantum',
    ring: 'phone, phone call, call me, calling, missed call, voicemail, ring ring, call me back, facetime, on the phone, pick up, hang up, hung up, telemarketer, answer the phone, dial, spam call, conference call, hop on a call, quick call',
    tick: 'deadline, due, due today, due tomorrow, due at midnight, late, running late, hurry, hurry up, asap, tick tock, clock, countdown timer, five minutes, ten minutes, last minute, overdue, waiting, still here, alarm, snooze, overslept, time is running out, procrastinating, procrastination, all nighter, 1159, midnight, eod, end of day, urgent',
    applause: 'thank you, thanks, congrats, congratulations, bravo, well done, good job, great job, nice work, proud, proud of you, applause, standing ovation, encore, graduated, graduation, promoted, promotion, i won, we won, award, oscar, grammy, first place, gold medal, nailed it, crushed it, birthday, happy birthday, retired, valedictorian, perfect score, passed my exam, i passed, got in, i got in, ladies and gentlemen, take a bow',
    drumroll: 'drumroll, drum roll, drumroll please, drum roll please, guess what, guess who, and the winner is, the winner is, announcement, big news, i have news, big reveal, reveal, introducing, breaking news, are you ready, wait for it, moment of truth, surprise, the results are in, coming soon, to be continued, suspense, spoiler, spoiler alert',
    heartbeat: 'nervous, anxious, heartbeat, heart rate, heart racing, scared, terrified, afraid, panic, panicking, stressed, stressing, first date, blind date, interview, job interview, butterflies, sweating, blushing, shaking, he texted, she texted, they texted, typing, dentist, needles, public speaking, presentation, exam, exams, final exam, mcat, midterm, caffeine, coffee, espresso shot, red bull',
    whoosh: 'zoom, fast, faster, whoosh, swoosh, speed, bye, goodbye, gotta go, im out, im leaving, peace out, see ya, later, vanish, vanished, disappeared, fly, flying, flight, airplane, ninja vanish, skedaddle, irish goodbye, on my way, omw, brb, running, sprint, race, windy, wind, missed the bus, there it goes, over my head',
    powerup: 'level up, leveled up, power up, gym, workout, gains, protein, swole, new pr, personal best, personal record, unlocked, achievement unlocked, achievement, high score, bonus round, game on, gamer, gaming, nintendo, playstation, xbox, minecraft, pokemon, upgrade, upgraded, new high score, lets do this, i got this, beast mode, energy, energized, recharged, buff, extra life, streak',
    shutter: 'photo, photos, picture, pictures, selfie, camera, instagram, insta, paparazzi, screenshot, say cheese, photoshoot, photogenic, headshot, passport photo, tiktok, influencer, model, polaroid, pics, pic, pics or it didnt happen, snapshot, candid, yearbook, linkedin photo',
  };
  // Recordings in sounds/, one file per name, fetched the first time they are needed.
  const CLIPS = {
    aww: 'aww, awww, awwww, so cute, thats so sweet',
    baa: 'baa, baaa, baa baa, sheep noise, black sheep',
    boing: 'boing, boingg, bouncy, sproing, spring loaded',
    bonk: 'bonk, bonked, hit on the head',
    boo: 'boo, booo, boooo, booooo, thumbs down',
    burp: 'burp, burpp, burps, buurp, excuse me burp',
    camera: 'camera, take a pic, screenshot, say cheese, caught in 4k',
    carcrash: 'crashed, total wreck, trainwreck, crash and burn',
    cheer: 'hooray, hurray, we won, lets gooo, yaaay',
    cork: 'cork, champagne, pop the bottle, cheers to that, celebrate',
    doorslam: 'door slam, slams the door, slammed the door, rage quit, storms out',
    drop: 'bloop, plop, water drop, drip drip, stay hydrated',
    error: 'error, error message, access denied, task failed, wrong answer',
    evillaugh: 'evil laugh, muahaha, mwahaha, bwahaha, muhahaha',
    flush: 'flush, flushed, toilet, down the drain, skibidi',
    gasp: 'gasp, gasps, le gasp, omg no way, shocked gasp',
    getout: 'get out, getout, get outt, get out of here, leave right now',
    glass: 'glass breaking, broken glass, shatter, shattered, smashed it',
    goat: 'goat scream, screaming goat, goat yell, yelling goat, scream like a goat',
    heartbeat: 'heartbeat, heart beat, badum',
    huh: 'huh, huhh, huhhh, say what now, wait huh',
    meow: 'meow, cat meow, kitty cat, here kitty, pspsps, meow meow',
    metalpipe: 'metal pipe, metal pipe falling, pipe drop, dropped the pipe, clang',
    monkey: 'monkey, ooh ooh aah aah, monke, monkey noises, ape mode',
    moo: 'moo, mooo, moo moo, cow moo, holy cow',
    munch: 'nom nom, munch, chewing, crunch crunch, om nom nom, snack time',
    nope: 'nope, nopee, nopenope, nah fam, absolutely not',
    notification: 'notification, new message, you got mail, ping me, ding',
    ohno: 'oh no, ohno, oh nooo, oh noes, uh oh',
    pop: 'pop, popped, pop off, bubble pop, plop',
    punch: 'punch, punched, punches you, falcon punch, knockout',
    quack: 'quack, quack quack, duck quack, ducky, what the duck',
    rain: 'its raining, rainy day, thunderstorm, thunder, raining cats and dogs',
    rooster: 'cock a doodle doo, rooster, wake up call, rise and shine, cockadoodledoo',
    scream: 'aaaa, aaaaaa, ahhhh, screams, screaming',
    seagull: 'seagull, sea gull, beach day, gimme your fries, seagulls',
    sigh: 'sigh, sighh, le sigh, sighs, siiigh',
    slap: 'slap, slapped, slaps you, smack',
    slip: 'slipped, slip on a banana, banana peel',
    sneeze: 'achoo, ahchoo, sneeze, bless you, allergies',
    snore: 'snore, snoring, zzz, zzzz, honk shoo',
    train: 'choo choo, train horn, all aboard, hype train, toot toot',
    typing: 'typing, keyboard warrior, furiously types, clickety clack',
    why: 'whyyy, whyyyy, but why, why god why, oh why',
    wolf: 'awoo, awooo, wolf howl, howl at the moon, full moon',
    woof: 'woof, woof woof, bark bark, dog bark, arf arf, bork',
    wow: 'wow, woww, wowww, wowzers, oh wow',
    yay: 'yay, yayy, yayyy, yippee, woohoo',
  }; //CLIPS
  // Title, artist, official YouTube upload (audio-only where there is one, since music videos have long intros), words that start it.
  const SONGS = [
    ['Runaway', 'Kanye West', 'Bm5iA4Zupek', 'runaway, kanye'], ['Dancing Queen', 'ABBA', '-sVB91NTa4A', 'abba, dancing queen'], ['Mamma Mia', 'ABBA', 'U4Sm7v6PDY8', 'mamma mia, mama mia'], ['Thriller', 'Michael Jackson', 'BsuEjAw5hg0', 'thriller, zombie, zombies'],
    ['Billie Jean', 'Michael Jackson', 'Kr4EQDVETuA', 'billie jean, moonwalk'], ['Beat It', 'Michael Jackson', 'kOn-HdEg6AQ', 'beat it'], ['Never Gonna Give You Up', 'Rick Astley', 'dQw4w9WgXcQ', 'never gonna, rickroll, rick roll, give you up'], ['Hello', 'Adele', 'SD1x6KfmrjM', 'adele, hello from the other side'],
    ['Rolling in the Deep', 'Adele', 'rYEDA3JcQqw', 'rolling in the deep, had it all'], ['All Star', 'Smash Mouth', 'L_jWHffIx5E', 'shrek, all star, swamp'], ['Mr. Brightside', 'The Killers', 'gGdGFtwCNBE', 'brightside, mr brightside, jealousy'], ['Take On Me', 'a-ha', 'f-BDCwxBF9Q', 'take on me'],
    ['Toxic', 'Britney Spears', '7l1A2gShWZo', 'toxic, britney'], ['Eye of the Tiger', 'Survivor', 'ktQ8FbzniLU', 'eye of the tiger, tiger, training montage'], ['The Final Countdown', 'Europe', '4hj8M8XZpis', 'final countdown, countdown'], ['Bohemian Rhapsody', 'Queen', 'fJ9rUzIMcZQ', 'bohemian, bohemian rhapsody, is this the real life'],
    ['Sweet Child O’ Mine', 'Guns N’ Roses', '1w7OgIMMRc4', 'sweet child, sweet child of mine'], ['Smells Like Teen Spirit', 'Nirvana', 'hTWKbfoikeg', 'teen spirit, nirvana, grunge'], ['Wonderwall', 'Oasis', 'eIgirOz-1EM', 'wonderwall, oasis, anyway heres wonderwall'], ['Shake It Off', 'Taylor Swift', 'mvVBuG4IOW4', 'shake it off, haters'],
    ['Blank Space', 'Taylor Swift', 'gir8BEqAutk', 'blank space, taylor swift, swiftie'], ['Baby', 'Justin Bieber', 'TpddIBTiDUc', 'baby baby, bieber, justin bieber'], ['Gangnam Style', 'PSY', '4pJx72N-x6k', 'gangnam, gangnam style'], ['Despacito', 'Luis Fonsi', '2bHBUs-k3ac', 'despacito'],
    ['Uptown Funk', 'Mark Ronson and Bruno Mars', '7Ya2U8XN_Zw', 'uptown funk, bruno mars, too hot'], ['Crazy in Love', 'Beyoncé', 'ViwtNLUqkMY', 'crazy in love, beyonce'], ['Single Ladies', 'Beyoncé', '4m1EFMoRFvY', 'single ladies, put a ring on it, im single'], ['Umbrella', 'Rihanna', 'c7gqxJRPByA', 'umbrella, rihanna, its raining'],
    ['Numb', 'Linkin Park', 'kXYiU_JCYtU', 'numb, linkin park'], ['In the End', 'Linkin Park', 'g9j5UzxEhEM', 'in the end, doesnt even matter'], ['Sandstorm', 'Darude', 'y6120QOlsfU', 'sandstorm, darude, rave'], ['September', 'Earth, Wind & Fire', '3cKtSlsYVEU', 'september, 21st night of september, do you remember'],
    ['Livin’ on a Prayer', 'Bon Jovi', 'lDK9QqIzhwk', 'livin on a prayer, living on a prayer, halfway there, bon jovi'], ['Don’t Stop Believin’', 'Journey', '1k8craCGpgs', 'dont stop believing, dont stop believin, small town girl'], ['All I Want for Christmas Is You', 'Mariah Carey', 'bXlk2q_kt3I', 'mariah, mariah carey, all i want for christmas'], ['Last Christmas', 'Wham!', '-YUH8Xfz-jg', 'last christmas, wham'],
    ['Hotline Bling', 'Drake', 'uxpDa-c-4Mc', 'hotline bling, drake, late night when you need my love'], ['God’s Plan', 'Drake', '1gU-ELcGGqg', 'gods plan'], ['Not Like Us', 'Kendrick Lamar', 'T6eK-2OQtew', 'not like us, kendrick, they not like us'], ['Somebody That I Used to Know', 'Gotye', '8UVNT4wvIGY', 'somebody that i used to know, used to know, my ex'],
    ['Barbie Girl', 'Aqua', 'ZyhrYis509A', 'barbie, barbie girl'], ['What Is Love', 'Haddaway', 'HEXWRTEbj1I', 'what is love, baby dont hurt me'], ['Stayin’ Alive', 'Bee Gees', 'GbsFCYEJGZ0', 'stayin alive, staying alive, disco, cpr'], ['Let It Go', 'Idina Menzel', 'L0MK7qz13bU', 'let it go, frozen, elsa'],
    ['bad guy', 'Billie Eilish', 'DyDfgMOUjCI', 'bad guy, billie eilish'], ['Espresso', 'Sabrina Carpenter', '51zjlMhdSTE', 'espresso, sabrina carpenter, thats that me'], ['Blinding Lights', 'The Weeknd', 'fHI8X4OXluQ', 'blinding lights, the weeknd'], ['Africa', 'Toto', 'aCFLgavufaY', 'africa, toto, bless the rains'],
  ].map(([title, artist, id, w]) => ({ title, artist, id, words: w.split(', ') }));

  // Around these, no joke sounds at all.
  const HUSH = /\b(die[ds]?|dying|dead|deaths?|funeral|passed away|passing|cancer|suicid\w*|kill (myself|himself|herself|themsel\w+)|end it all|self harm|miscarr\w+|stillborn|hospice|overdos\w+|grief|grieving|rest in peace|rape[ds]?|abus\w+|assault\w*|chemo\w*|tumou?rs?|diagnos\w+|terminal(ly)? ill|stroke|heart attack|icu|life support|terroris\w+|shooting|car (crash|accident|wreck)|abortion|bereave\w+)\b/i;
  const clean = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’‘]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const map = new Map();
  for (const [sound, list] of Object.entries(SOUNDS)) for (const w of list.split(', ')) if (!map.has(w)) map.set(w, { sound });
  for (const [clip, list] of Object.entries(CLIPS)) for (const w of list.split(', ')) map.set(w, { sound: 'clip:' + clip });
  for (const song of SONGS) for (const w of song.words) map.set(w, { song });
  // The longest phrase that the text ends with. "bruhhhh" and "hahahaha" count too.
  function find(text) {
    const w = clean(text.slice(-90)).split(' ').slice(-7), forms = x => [x, x.replace(/(.)\1{2,}/g, '$1$1'), x.replace(/(.)\1{2,}/g, '$1'), x.replace(/\b(ha|he){3,}h?\b/g, 'haha')];
    for (let n = w.length; n > 0; n--) for (const f of forms(w.slice(-n).join(' '))) { const hit = map.get(f); if (hit) return { ...hit, phrase: f }; }
    return null;
  }
  // Your own clips: the file name is the trigger, and commas give several ("vine boom, sus.mp3").
  const names = file => file.replace(/\.[a-z0-9]+$/i, '').split(',').map(clean).filter(Boolean);
  const add = file => { const n = names(file); for (const w of n) map.set(w, { sound: 'my:' + n[0], own: true }); return n; };
  root.Triggers = { add, CLIPS, SOUNDS, SONGS, HUSH, find, clean, count: map.size };
})(typeof module === 'object' ? module.exports : window);
