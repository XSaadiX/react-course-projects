// Offline movie catalog for the hosted demo (the OMDb API can't be called from this host).
// Ratings are approximate IMDb ratings; plots are short summaries.
const raw = [
  ["Inception", 2010, 148, 8.8, "16 Jul 2010", "Christopher Nolan", "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page", "Action, Sci-Fi, Thriller", "A thief who steals secrets from dreams is offered one last job: planting an idea instead of taking one."],
  ["Interstellar", 2014, 169, 8.7, "07 Nov 2014", "Christopher Nolan", "Matthew McConaughey, Anne Hathaway, Jessica Chastain", "Adventure, Drama, Sci-Fi", "With Earth failing, a former pilot leads a mission through a wormhole to find humanity a new home."],
  ["The Dark Knight", 2008, 152, 9.0, "18 Jul 2008", "Christopher Nolan", "Christian Bale, Heath Ledger, Aaron Eckhart", "Action, Crime, Drama", "Batman faces the Joker, a criminal who wants to prove that anyone can be pushed into chaos."],
  ["The Matrix", 1999, 136, 8.7, "31 Mar 1999", "Lana Wachowski, Lilly Wachowski", "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss", "Action, Sci-Fi", "A hacker learns that the world he knows is a simulation and joins the fight against its machine rulers."],
  ["The Social Network", 2010, 120, 7.8, "01 Oct 2010", "David Fincher", "Jesse Eisenberg, Andrew Garfield, Justin Timberlake", "Biography, Drama", "The founding of Facebook and the lawsuits that followed, told through two depositions."],
  ["The Imitation Game", 2014, 114, 8.0, "25 Dec 2014", "Morten Tyldum", "Benedict Cumberbatch, Keira Knightley, Matthew Goode", "Biography, Drama, Thriller", "Alan Turing and his team race to break the German Enigma code during the Second World War."],
  ["The Martian", 2015, 144, 8.0, "02 Oct 2015", "Ridley Scott", "Matt Damon, Jessica Chastain, Kristen Wiig", "Adventure, Drama, Sci-Fi", "An astronaut stranded on Mars uses science and stubbornness to survive until rescue."],
  ["Arrival", 2016, 116, 7.9, "11 Nov 2016", "Denis Villeneuve", "Amy Adams, Jeremy Renner, Forest Whitaker", "Drama, Mystery, Sci-Fi", "A linguist is recruited to talk to visitors whose language changes how she experiences time."],
  ["Dune", 2021, 155, 8.0, "22 Oct 2021", "Denis Villeneuve", "Timothée Chalamet, Rebecca Ferguson, Zendaya", "Action, Adventure, Drama", "A noble family takes control of a desert planet that holds the most valuable substance in the universe."],
  ["Dune: Part Two", 2024, 166, 8.5, "01 Mar 2024", "Denis Villeneuve", "Timothée Chalamet, Zendaya, Rebecca Ferguson", "Action, Adventure, Drama", "Paul Atreides joins the Fremen and seeks revenge on those who destroyed his family."],
  ["Oppenheimer", 2023, 180, 8.3, "21 Jul 2023", "Christopher Nolan", "Cillian Murphy, Emily Blunt, Matt Damon", "Biography, Drama, History", "The story of the physicist who led the Manhattan Project and lived with what it created."],
  ["Parasite", 2019, 132, 8.5, "08 Nov 2019", "Bong Joon Ho", "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong", "Drama, Thriller", "A poor family schemes its way into working for a rich household, until a secret changes everything."],
  ["Whiplash", 2014, 106, 8.5, "15 Oct 2014", "Damien Chazelle", "Miles Teller, J.K. Simmons, Melissa Benoist", "Drama, Music", "A young drummer is pushed to his limits by a ruthless music teacher."],
  ["The Grand Budapest Hotel", 2014, 99, 8.1, "28 Mar 2014", "Wes Anderson", "Ralph Fiennes, Tony Revolori, F. Murray Abraham", "Adventure, Comedy, Crime", "A legendary concierge and his lobby boy are pulled into the theft of a priceless painting."],
  ["Spider-Man: Into the Spider-Verse", 2018, 117, 8.4, "14 Dec 2018", "Bob Persichetti, Peter Ramsey, Rodney Rothman", "Shameik Moore, Jake Johnson, Hailee Steinfeld", "Animation, Action, Adventure", "Teenager Miles Morales becomes Spider-Man and meets other Spider-heroes from parallel worlds."],
  ["Spider-Man: Across the Spider-Verse", 2023, 140, 8.5, "02 Jun 2023", "Joaquim Dos Santos, Kemp Powers, Justin K. Thompson", "Shameik Moore, Hailee Steinfeld, Oscar Isaac", "Animation, Action, Adventure", "Miles travels across the multiverse and clashes with a society of Spider-People."],
  ["Coco", 2017, 105, 8.4, "22 Nov 2017", "Lee Unkrich, Adrian Molina", "Anthony Gonzalez, Gael García Bernal, Benjamin Bratt", "Animation, Adventure, Family", "A boy who dreams of music enters the Land of the Dead to find his great-great-grandfather."],
  ["Inside Out", 2015, 95, 8.1, "19 Jun 2015", "Pete Docter, Ronnie del Carmen", "Amy Poehler, Phyllis Smith, Richard Kind", "Animation, Adventure, Comedy", "The emotions inside a girl's head struggle to guide her through a move to a new city."],
  ["Up", 2009, 96, 8.3, "29 May 2009", "Pete Docter, Bob Peterson", "Ed Asner, Jordan Nagai, John Ratzenberger", "Animation, Adventure, Comedy", "A widower ties thousands of balloons to his house and flies to South America, with a stowaway."],
  ["Ratatouille", 2007, 111, 8.1, "29 Jun 2007", "Brad Bird, Jan Pinkava", "Patton Oswalt, Ian Holm, Lou Romano", "Animation, Adventure, Comedy", "A rat with a gift for cooking teams up with a young kitchen worker in Paris."],
  ["Gladiator", 2000, 155, 8.5, "05 May 2000", "Ridley Scott", "Russell Crowe, Joaquin Phoenix, Connie Nielsen", "Action, Adventure, Drama", "A betrayed Roman general becomes a gladiator and seeks revenge on the emperor."],
  ["The Shawshank Redemption", 1994, 142, 9.3, "14 Oct 1994", "Frank Darabont", "Tim Robbins, Morgan Freeman, Bob Gunton", "Drama", "Two prisoners form a lasting friendship and find hope over decades behind bars."],
  ["The Godfather", 1972, 175, 9.2, "24 Mar 1972", "Francis Ford Coppola", "Marlon Brando, Al Pacino, James Caan", "Crime, Drama", "The aging head of a crime family hands control of his empire to his reluctant son."],
  ["Pulp Fiction", 1994, 154, 8.9, "14 Oct 1994", "Quentin Tarantino", "John Travolta, Uma Thurman, Samuel L. Jackson", "Crime, Drama", "Stories of hitmen, a boxer and a gangster's wife intertwine in Los Angeles."],
  ["Fight Club", 1999, 139, 8.8, "15 Oct 1999", "David Fincher", "Brad Pitt, Edward Norton, Helena Bonham Carter", "Drama", "An office worker and a soap salesman start an underground fight club that grows out of control."],
  ["Forrest Gump", 1994, 142, 8.8, "06 Jul 1994", "Robert Zemeckis", "Tom Hanks, Robin Wright, Gary Sinise", "Drama, Romance", "A kind man with a simple outlook drifts through decades of American history."],
  ["Back to the Future", 1985, 116, 8.5, "03 Jul 1985", "Robert Zemeckis", "Michael J. Fox, Christopher Lloyd, Lea Thompson", "Adventure, Comedy, Sci-Fi", "A teenager is sent back to 1955 in a time-travelling car and must make sure his parents meet."],
  ["Mad Max: Fury Road", 2015, 120, 8.1, "15 May 2015", "George Miller", "Tom Hardy, Charlize Theron, Nicholas Hoult", "Action, Adventure, Sci-Fi", "In a desert wasteland, a drifter and a rebel warrior flee a tyrant across the sand."],
  ["Top Gun: Maverick", 2022, 130, 8.2, "27 May 2022", "Joseph Kosinski", "Tom Cruise, Jennifer Connelly, Miles Teller", "Action, Drama", "A veteran navy pilot trains a group of young graduates for a near-impossible mission."],
  ["Everything Everywhere All at Once", 2022, 139, 7.8, "08 Apr 2022", "Daniel Kwan, Daniel Scheinert", "Michelle Yeoh, Ke Huy Quan, Jamie Lee Curtis", "Action, Adventure, Comedy", "A laundromat owner discovers she can access the lives of her other selves across the multiverse."],
  ["The Prestige", 2006, 130, 8.5, "20 Oct 2006", "Christopher Nolan", "Christian Bale, Hugh Jackman, Scarlett Johansson", "Drama, Mystery, Sci-Fi", "Two rival magicians in Victorian London compete to create the ultimate illusion."],
  ["Blade Runner 2049", 2017, 164, 8.0, "06 Oct 2017", "Denis Villeneuve", "Ryan Gosling, Harrison Ford, Ana de Armas", "Action, Drama, Mystery", "A young blade runner uncovers a secret that leads him to a former blade runner missing for 30 years."],
  ["Soul", 2020, 100, 8.0, "25 Dec 2020", "Pete Docter, Kemp Powers", "Jamie Foxx, Tina Fey, Graham Norton", "Animation, Adventure, Comedy", "A music teacher's soul is separated from his body just before his big break."],
  ["Steve Jobs", 2015, 122, 7.2, "23 Oct 2015", "Danny Boyle", "Michael Fassbender, Kate Winslet, Seth Rogen", "Biography, Drama", "Three product launches show the man behind Apple and the people around him."],
];

const palettes = [
  ["#0f2027", "#2c5364"], ["#232526", "#414345"], ["#3a1c71", "#d76d77"], ["#134e5e", "#71b280"],
  ["#41295a", "#2f0743"], ["#c94b4b", "#4b134f"], ["#1f4037", "#99f2c8"], ["#373b44", "#4286f4"],
  ["#f12711", "#f5af19"], ["#0b8793", "#360033"], ["#16222a", "#3a6073"], ["#5c258d", "#4389a2"],
];

function poster(title, year, i) {
  const [a, b] = palettes[i % palettes.length];
  const words = title.split(" ");
  const lines = [];
  let line = "";
  words.forEach((w) => {
    if ((line + " " + w).trim().length > 12) {
      lines.push(line.trim());
      line = w;
    } else line += " " + w;
  });
  lines.push(line.trim());
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const text = lines
    .slice(0, 4)
    .map((l, k) => `<text x="20" y="${170 + k * 34}" font-family="Georgia,serif" font-size="28" font-weight="700" fill="#fff">${esc(l)}</text>`)
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="444" viewBox="0 0 300 444"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="300" height="444" fill="url(#g)"/><circle cx="230" cy="90" r="70" fill="#fff" opacity=".08"/><circle cx="60" cy="380" r="110" fill="#000" opacity=".12"/>${text}<text x="20" y="410" font-family="Arial,sans-serif" font-size="18" fill="#fff" opacity=".8">${year}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

export const catalog = raw.map(([Title, Year, mins, rating, Released, Director, Actors, Genre, Plot], i) => ({
  imdbID: "up" + String(i + 1).padStart(3, "0"),
  Title,
  Year: String(Year),
  Runtime: `${mins} min`,
  imdbRating: String(rating),
  Released,
  Director,
  Actors,
  Genre,
  Plot,
  Poster: poster(Title, Year, i),
}));

const wait = (ms, signal) =>
  new Promise((res, rej) => {
    const t = setTimeout(res, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(t);
      const e = new Error("aborted");
      e.name = "AbortError";
      rej(e);
    });
  });

export async function searchMovies(query, signal) {
  await wait(250, signal);
  const q = query.toLowerCase();
  return catalog.filter(
    (m) =>
      m.Title.toLowerCase().includes(q) ||
      m.Director.toLowerCase().includes(q) ||
      m.Actors.toLowerCase().includes(q) ||
      m.Genre.toLowerCase().includes(q)
  );
}

export async function getMovie(id) {
  await wait(150);
  return catalog.find((m) => m.imdbID === id);
}
