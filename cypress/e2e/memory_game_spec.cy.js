const readLetters = () => cy.get(".card").then(($cards) => [...$cards].map((card) => card.textContent.trim()));

const pairsOf = (letters) => {
  const pairs = {};
  letters.forEach((letter, i) => (pairs[letter] = pairs[letter] || []).push(i));
  return Object.values(pairs);
};

const mismatchFor0 = (letters) => letters.findIndex((letter, i) => i > 0 && letter !== letters[0]);

const card = (i) => cy.get(".card").eq(i);

describe("Memory Game", () => {
  beforeEach(() => {
    cy.clock();
    cy.visit("/");
    cy.contains("button", "Start").click();
  });

  it("waits on a Start screen before the game begins", () => {
    cy.visit("/");
    cy.contains("How to play");
    cy.get(".card").should("not.exist");
    cy.tick(10000);
    cy.contains("button", "Start").click();
    cy.get(".card").should("have.length", 16);
    cy.contains("Time Left: 60s");
  });

  it("starts with 16 face-down cards, a 60s timer and 30 clicks", () => {
    cy.contains("h1", "Memory Game");
    cy.get(".card").should("have.length", 16);
    cy.get(".card.flipped").should("have.length", 0);
    cy.get('.card[aria-label="Face-down card"]').should("have.length", 16);
    cy.contains("Time Left: 60s");
    cy.contains("Clicks Left: 30");
  });

  it("deals 8 letters, A to H, two of each", () => {
    readLetters().then((letters) => {
      expect([...letters].sort().join("")).to.equal("AABBCCDDEEFFGGHH");
    });
  });

  it("counts the timer down every second", () => {
    cy.tick(5000);
    cy.contains("Time Left: 55s");
  });

  it("flips a card to show its letter, and uses one click", () => {
    readLetters().then((letters) => {
      card(0).click();
      card(0).should("have.class", "flipped").and("have.attr", "aria-label", `Letter ${letters[0]}`);
      cy.contains("Clicks Left: 29");
    });
  });

  it("shows letters the right way round, not mirrored", () => {
    card(0).click();
    cy.wait(600);
    card(0).then(($card) => {
      const inner = $card[0].querySelector(".card-inner");
      const front = $card[0].querySelector(".card-front");
      const turn = new DOMMatrix(getComputedStyle(inner).transform).multiply(
        new DOMMatrix(getComputedStyle(front).transform)
      );
      expect(turn.m11, "front face faces the player").to.be.closeTo(1, 0.01);
    });
  });

  it("keeps a matching pair face up", () => {
    readLetters().then((letters) => {
      const [a, b] = pairsOf(letters)[0];
      card(a).click();
      card(b).click();
      card(a).should("have.class", "flipped").and("have.class", "matched");
      card(b).should("have.class", "flipped").and("have.class", "matched");
      cy.tick(2000);
      cy.get(".card.matched").should("have.length", 2);
    });
  });

  it("turns a wrong pair back over after one second", () => {
    readLetters().then((letters) => {
      card(0).click();
      card(mismatchFor0(letters)).click();
      cy.get(".card.flipped").should("have.length", 2);
      cy.tick(1000);
      cy.get(".card.flipped").should("have.length", 0);
    });
  });

  it("ignores more clicks while a wrong pair is showing", () => {
    readLetters().then((letters) => {
      const j = mismatchFor0(letters);
      const others = [...Array(16).keys()].filter((i) => i !== 0 && i !== j);
      card(0).click();
      card(j).click();
      others.forEach((i) => card(i).click());
      cy.get(".card.flipped").should("have.length", 2);
      cy.contains("Clicks Left: 28");
    });
  });

  it("does not use a click when the same card is clicked twice", () => {
    card(0).click();
    card(0).click();
    cy.contains("Clicks Left: 29");
    cy.get(".card.flipped").should("have.length", 1);
  });

  it("does not use a click on an already matched card", () => {
    readLetters().then((letters) => {
      const [a, b] = pairsOf(letters)[0];
      card(a).click();
      card(b).click();
      cy.contains("Clicks Left: 28");
      card(a).click();
      card(b).click();
      cy.contains("Clicks Left: 28");
      cy.get(".card.flipped").should("have.length", 2);
    });
  });

  it("says You Win! when every pair is matched", () => {
    readLetters().then((letters) => {
      pairsOf(letters).forEach(([a, b]) => {
        card(a).click();
        card(b).click();
      });
      cy.contains("h2", "You Win!");
      cy.contains("Time Taken:");
      cy.contains("Clicks: 16");
      cy.contains("Game Over").should("not.exist");
    });
  });

  it("says Game Over / Time's up! when the timer reaches 0", () => {
    cy.tick(60000);
    cy.contains("h2", "Game Over");
    cy.contains("Time's up!");
    cy.contains("Time Taken: 60s");
  });

  it("says Game Over / Out of clicks! after 30 clicks without winning", () => {
    readLetters().then((letters) => {
      const j = mismatchFor0(letters);
      for (let round = 0; round < 15; round++) {
        card(0).click();
        card(j).click();
        cy.tick(1000);
      }
      cy.contains("h2", "Game Over");
      cy.contains("Out of clicks!");
      cy.contains("Clicks: 30");
    });
  });

  it("Play again starts a fresh game", () => {
    cy.tick(60000);
    cy.contains("Game Over");
    cy.contains("button", "Play again").click();
    cy.get(".card").should("have.length", 16);
    cy.get(".card.flipped").should("have.length", 0);
    cy.contains("Time Left: 60s");
    cy.contains("Clicks Left: 30");
  });

  it("fits small and large screens without sideways scrolling", () => {
    [
      [320, 568],
      [390, 844],
      [1280, 720],
    ].forEach(([width, height]) => {
      cy.viewport(width, height);
      cy.get(".board").should("be.visible");
      cy.document().then((doc) => {
        expect(doc.documentElement.scrollWidth, `page width at ${width}px`).to.be.at.most(width);
      });
    });
  });
});
