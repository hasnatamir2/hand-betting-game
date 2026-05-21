import { GameScreen } from "./components/game/GameScreen";
import { LandingPage } from "./components/landing/LandingPage";
import { useGameStore } from "./stores/game-store";

function App() {
  const status = useGameStore((state) => state.game.status);
  const startGame = useGameStore((state) => state.startGame);

  return status === "idle" ? (
    <LandingPage onStart={startGame} />
  ) : (
    <GameScreen />
  );
}

export default App;
