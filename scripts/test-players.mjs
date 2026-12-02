
const GAME_CODE = process.argv[2]?.toUpperCase();
const SERVER_URL = process.argv[3] || "ws://localhost:3000";
const PLAYER_COUNT = 40;

if (!GAME_CODE) {
  console.error("Usage: bun run scripts/test-players.mjs GAMECODE");
  process.exit(1);
}

const sockets = [];
let joinedCount = 0;
let confirmedCount = 0;

console.log(`Connecting ${PLAYER_COUNT} simulated players...`);

function connectPlayer(number) {
  return new Promise((resolve) => {
    const name = `Test Player ${String(number).padStart(2, "0")}`;
    const url = `${SERVER_URL}/ws?gameCode=${GAME_CODE}&role=player`;
    const socket = new WebSocket(url);

    sockets.push(socket);

    let completed = false;
    let careerConfirmed = false;

    socket.addEventListener("open", () => {
      socket.send(JSON.stringify({
        type: "join",
        name,
      }));
    });

    socket.addEventListener("message", (event) => {
      let data;

      try {
        data = JSON.parse(event.data);
      } catch {
        return;
      }

      if (data.type === "joined" && !completed) {
        completed = true;
        joinedCount++;

        console.log(`✓ ${name} joined (${joinedCount}/${PLAYER_COUNT})`);
        resolve(true);
      }

      if (data.type === "career-selection-started" && !careerConfirmed) {
        careerConfirmed = true;

        socket.send(JSON.stringify({
          type: "confirm-career",
          socCode: "13-2011",
          careerTitle: "Accountant",
          monthlySpendableIncome: 4000,
        }));

        confirmedCount++;
        console.log(`✓ ${name} selected Accountant (${confirmedCount}/${PLAYER_COUNT})`);
      }

      if (data.type === "join-error" && !completed) {
        completed = true;
        console.error(`✗ ${name}: ${data.message}`);
        resolve(false);
      }
    });

    socket.addEventListener("error", () => {
      if (!completed) {
        completed = true;
        console.error(`✗ ${name}: Connection failed`);
        resolve(false);
      }
    });

    socket.addEventListener("close", () => {
      if (!completed) {
        completed = true;
        console.error(`✗ ${name}: Connection closed before joining`);
        resolve(false);
      }
    });
  });
}

async function main() {
  const results = await Promise.all(
    Array.from(
      { length: PLAYER_COUNT },
      (_, index) => connectPlayer(index + 1),
    ),
  );

  console.log("");
  console.log(`Successfully connected: ${results.filter(Boolean).length}/${PLAYER_COUNT}`);
  console.log("Waiting for the host to start career selection...");
  console.log("Simulated players will automatically confirm their careers.");
  console.log("Press Ctrl+C to disconnect them.");
}

process.on("SIGINT", () => {
  console.log("\nDisconnecting simulated players...");

  for (const socket of sockets) {
    if (socket.readyState === WebSocket.OPEN) {
      socket.close();
    }
  }

  process.exit(0);
});

main();
