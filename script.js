const teamName = document.getElementById("team");
const typeOfSport = document.getElementById("sport");
const worldCupYear = document.getElementById("year");
const headCoach = document.getElementById("head-coach");
const playerCards = document.getElementById("player-cards");
const playersDropdownList = document.getElementById("players");
const myFavoriteFootballTeam = {
  team: "Manchester United",
  sport: "Football",
  year: 2027,
  isWorldCupWinner: true,
  headCoach: {
    coachName: "Mauricio Pochettino",
    matches: 7,
  },
  players: [
    {
      name: "Murcus Rashford",
      position: "forward",
      number: 9,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Shea Lacey",
      position: "forward",
      number: 31,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Andrey Santos",
      position: "midfielder",
      number: 17,
      isCaptain: false,
      nickname: null,
    },
     {
      name: "Manuel Ugarte",
      position: "midfielder",
      number: 25,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Tyler Fletcher",
      position: "midfielder",
      number: 39,
      isCaptain: false,
      nickname: null,
    },
     {
      name: "Jack Fletcher",
      position: "midfielder",
      number: 38,
      isCaptain: false,
      nickname: null,
    },
     {
      name: "Youri Tielemans",
      position: "midfielder",
      number: 18,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Lisandro Martinez",
      position: "defender",
      number: 6,
      isCaptain: false,
      nickname: "The Butcher",
    },
    {
      name: "Harry Maguire",
      position: "defender",
      number: 5,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Amad Dialo",
      position: "forward",
      number: 16,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Carlos Baleba",
      position: "Midfielder",
      number: 20,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Leny Yoro",
      position: "defender",
      number: 15,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Bruno Fernandes",
      position: "midfielder",
      number: 8,
      isCaptain: true,
      nickname: null,
    },
    {
      name: "Matheus Cunha",
      position: "forward",
      number: 10,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Brian Mbeumo",
      position: "forward",
      number: 19,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Kobbie Mainoo",
      position: "midfielder",
      number: 37,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Luke Shaw",
      position: "defender",
      number: 23,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Noussair Mazraoui",
      position: "defender",
      number: 14,
      isCaptain: false,
      nickname: "Nous",
    },
    {
      name: "Senne Lammens",
      position: "goalkeeper",
      number: 1,
      isCaptain: false,
      nickname: null,
    },
     {
      name: "Dermot Mee",
      position: "goalkeeper",
      number: 45,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Diogo Dalot",
      position: "defender",
      number: 16,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Benjamin Šeško",
      position: "forward",
      number: 30,
      isCaptain: false,
      nickname: "Ben",
    },
    {
      name: "Karl Darlow",
      position: "goalkeeper",
      number: 12,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Patrick Dorgu",
      position: "defender",
      number: 13,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Joshua Zirkze",
      position: "forward",
      number: 11,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Marson Mount",
      position: "midfielder",
      number: 7,
      isCaptain: false,
      nickname: "Mase",
    },
    {
      name: "Tom Heaton",
      position: "goalkeeper",
      number: 22,
      isCaptain: false,
      nickname: "Heat",
    },
    {
      name: "Ayden Heaven",
      position: "defender",
      number: 26,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Matthijs de Ligt",
      position: "defender",
      number: 4,
      isCaptain: false,
      nickname: null,
    },
    {
      name: "Harry Amass",
      position: "defender",
      number: 41,
      isCaptain: false,
      nickname: null,
    },
  ],
};

Object.freeze(myFavoriteFootballTeam);
const { sport, team, year, players } = myFavoriteFootballTeam;
const { coachName } = myFavoriteFootballTeam.headCoach;

typeOfSport.textContent = sport;
teamName.textContent = team;
worldCupYear.textContent = year;
headCoach.textContent = coachName;


const setPlayerCards = (arr = players) => {
  playerCards.innerHTML = arr
    .map(
      ({ name, position, number, isCaptain, nickname }) => {
        return `
          <div class="player-card">
            <div class="card-top">
              <h2>${isCaptain ? "(Captain) " : ""}${name}</h2>

              <span class="player-number">
                ${String(number).padStart(2, "0")}
              </span>
            </div>

            <span class="position-badge">
              ${position.toLowerCase()}
            </span>

            <p>Position: <strong>${position.toLowerCase()}</strong></p>
            <p>Number: <strong>${number}</strong></p>
            <p>Nickname: <strong>${nickname ?? "N/A"}</strong></p>
          </div>
        `;
      }
    )
    .join("");
};
setPlayerCards();

playersDropdownList.addEventListener("change", (e) => {
  playerCards.innerHTML = "";

  switch (e.target.value) {
    case "nickname":
      setPlayerCards(players.filter((player) => player.nickname !== null));
      break;
    case "forward":
      setPlayerCards(players.filter((player) => player.position === "forward"));
      break;
    case "midfielder":
      setPlayerCards(
        players.filter((player) => player.position === "midfielder")
      );
      break;
    case "defender":
      setPlayerCards(
        players.filter((player) => player.position === "defender")
      );
      break;
    case "goalkeeper":
      setPlayerCards(
        players.filter((player) => player.position === "goalkeeper")
      );
      break;

default:
    
    setPlayerCards();
    break;

  }
});
