
<template>
  <div class="info-page">
    <div class="info-container">
      <header class="info-header">
        <h1>About the Career Explorer</h1>
        <div class="info-divider"></div>
        <p class="info-intro">
          Learn how career choices, income, and everyday financial decisions
          can shape your financial future.
        </p>
      </header>

      <section class="info-section">
        <h2>About the Game</h2>
        <p>
          The BLS Career Explorer is an interactive financial literacy game
          designed to help students understand the connection between career
          choices, income, and personal budgeting.
        </p>
        <p>
          Throughout the experience, players make decisions about housing,
          transportation, savings, and other everyday expenses while seeing
          how those choices affect their available income.
        </p>
      </section>

      <section class="info-section">
        <h2>How to Play</h2>
        <ol>
          <li>Join a game using the QR code or game code provided by the host.</li>
          <li>Choose a career and review its estimated salary.</li>
          <li>Make financial decisions as each question appears.</li>
          <li>Experience unexpected events that can affect your life.</li>
          <li>Compare your final financial standing with other players.</li>
        </ol>
      </section>

      <section class="info-section">
        <h2>Understanding Your Budget</h2>
        <p>
          Your career salary represents your estimated gross income. Taxes
          and other financial commitments reduce the amount of money available
          to spend.
        </p>
        <p>
          The game demonstrates how everyday expenses and unexpected events
          can influence your financial situation. Making thoughtful decisions
          can help you better understand the importance of budgeting.
        </p>
      </section>

      <section class="info-section">
        <h2>Career and Salary Information</h2>
        <p>
          Career information and wage estimates are based on data from the
          U.S. Bureau of Labor Statistics (BLS).
        </p>
        <p>
          Salary information is intended for educational purposes. Actual
          earnings can vary depending on experience, location, education,
          and other factors.
        </p>
        <a
          class="info-link"
          href="https://www.bls.gov/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit the U.S. Bureau of Labor Statistics
        </a>
      </section>

      <section class="info-section">
        <h2>Educational Purpose</h2>
        <p>
          The goal of this project is to encourage financial awareness and
          help students recognize how career decisions, budgeting, saving,
          and spending habits can influence their financial future.
        </p>
      </section>

      <footer class="info-footer">
        <p>BLS Career Explorer</p>
        <p>Center for Personal Financial Management</p>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.info-page {
  width: 100%;
  min-height: 100vh;
  padding: 32px 24px 48px;
  box-sizing: border-box;
  background: transparent;
}

.info-container {
  width: min(100%, 1000px);
  margin: 0 auto;
}

.info-header {
  margin-bottom: 32px;
  text-align: center;
}

.info-eyebrow {
  margin-bottom: 10px;
  color: #d9ad4b;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.14em;
}

.info-header h1 {
  margin: 0;
  color: #ffffff;
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-weight: 850;
  letter-spacing: -0.035em;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.info-divider {
  width: 64px;
  height: 4px;
  margin: 16px auto;
  border-radius: 999px;
  background: #d9ad4b;
}

.info-intro {
  max-width: 650px;
  margin: 0 auto;
  color: #f1f5f9;
  font-size: 1rem;
  line-height: 1.7;
}

.info-section {
  margin-bottom: 22px;
  padding: 28px 32px;
  border: 1px solid #e1e7ef;
  border-top: 4px solid #d9ad4b;
  border-radius: 16px;
  background: #ffffff;
  color: #153f70;
  box-shadow: 0 8px 24px rgba(15, 39, 68, 0.1);
}

.info-section h2 {
  margin: 0 0 16px;
  color: #153f70;
  font-size: 1.3rem;
  font-weight: 800;
}

.info-section p,
.info-section li {
  color: #526174;
  font-size: 0.97rem;
  line-height: 1.8;
}

.info-section p {
  margin: 0 0 12px;
}

.info-section p:last-child {
  margin-bottom: 0;
}

.info-section ol {
  margin: 0;
  padding-left: 24px;
}

.info-section li {
  padding-left: 5px;
  margin-bottom: 8px;
}

.info-section li:last-child {
  margin-bottom: 0;
}

.info-link {
  display: inline-block;
  margin-top: 14px;
  color: #153f70;
  font-weight: 750;
  text-decoration-color: #d9ad4b;
  text-underline-offset: 4px;
}

.info-link:hover {
  color: #87621b;
}

.info-footer {
  padding: 20px 0;
  color: #f1f5f9;
  text-align: center;
  font-size: 0.85rem;
}

.info-footer p {
  margin: 5px 0;
}

@media (max-width: 767.98px) {
  .info-page {
    padding: 24px 12px 32px;
  }

  .info-header {
    margin-bottom: 24px;
  }

  .info-section {
    padding: 22px 18px;
    margin-bottom: 16px;
  }

  .info-section h2 {
    font-size: 1.15rem;
  }
}
</style>
