import Header from "./composants/Header";

export default function Api({ theme, setTheme }) {
  return (
    <div>
      <Header theme={theme} setTheme={setTheme} />
      <p>api</p>
    </div>
  );
}
