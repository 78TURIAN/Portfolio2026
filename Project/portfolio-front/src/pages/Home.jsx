import Header from "./composants/Header";

export default function Home({ theme, setTheme }) {
  return (
    <div>
      <Header theme={theme} setTheme={setTheme} />
      <p>huitre</p>
    </div>
  );
}
