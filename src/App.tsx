import clsx from "clsx";
import React from "react";

import { levelOne, levelThree, levelTwo } from "./assets/levels";
import Card from "./components/card/Card";
import { bigCardStyles } from "./components/card/Card.css";
import Credits from "./components/credits/Credits";
import CardHistory from "./components/history/CardHistory";
import {
  appStyles,
  levelButtonStyles,
  levelsStyles,
  nextCardButtonStlyes,
  questionStyles,
  selectedLevelStyles,
  titleStyles,
} from "./styles/app.css";

const FINAL_MESSAGE = "You have finished this level!";

type LevelKey = "levelOne" | "levelTwo" | "levelThree";

function shuffleDeck(cards: string[]) {
  // Deduplicate while preserving unique prompts, then shuffle a copy.
  const copy = Array.from(new Set(cards));
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function App() {
  const [decks, setDecks] = React.useState<Record<LevelKey, string[]>>(() => ({
    levelOne: shuffleDeck(levelOne),
    levelTwo: shuffleDeck(levelTwo),
    levelThree: shuffleDeck(levelThree),
  }));

  const [currLevel, setLevel] = React.useState<LevelKey>("levelOne");
  const [currCard, setCurrCard] = React.useState<string>(() => decks.levelOne[0] ?? FINAL_MESSAGE);
  const [cardHistory, setCardHistory] = React.useState<string[]>([]);

  function handleChangeLevel(newLevel: LevelKey) {
    setLevel(newLevel);
    const remaining = decks[newLevel];
    setCurrCard(remaining.length > 0 ? remaining[0] : FINAL_MESSAGE);
  }

  const buttons = (Object.keys(decks) as LevelKey[]).map((level) => (
    <button
      className={clsx(levelButtonStyles, { [selectedLevelStyles]: level === currLevel })}
      onClick={() => handleChangeLevel(level)}
      key={level}
    >
      {level.split(/(?=[A-Z])/).join(" ")}
    </button>
  ));

  function handleNextCard() {
    const remaining = decks[currLevel];
    if (remaining.length === 0 || currCard === FINAL_MESSAGE) {
      setCurrCard(FINAL_MESSAGE);
      return;
    }

    const [current, ...rest] = remaining;
    setCardHistory((prev) => [current, ...prev]);
    setDecks((prev) => ({ ...prev, [currLevel]: rest }));
    setCurrCard(rest.length > 0 ? rest[0] : FINAL_MESSAGE);
  }

  return (
    <div className={appStyles}>
      <Credits />
      <div className={levelsStyles}>{buttons}</div>
      <div className={questionStyles}>
        <div className={titleStyles}>wnrs</div>
        <Card styleName={bigCardStyles} question={currCard} />
        <button className={nextCardButtonStlyes} onClick={() => handleNextCard()}>
          next card
        </button>
      </div>
      <CardHistory cardHistory={cardHistory} />
    </div>
  );
}

export default App;
