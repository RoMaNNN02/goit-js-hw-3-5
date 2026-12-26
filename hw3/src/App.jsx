//json:
import user from "./components/1Task/1task.json";
import data from "./components/2Task/2task.json";
import friends from "./components/3Task/3task.json";
import transactions from "./components/4Task/4task.json";
//
import "./App.css";
import "./components/1Task/1task.css";
import "./components/2Task/2task.css";
import "./components/3Task/3task.css";
import "./components/4Task/4task.css";

import { FirstTask } from "./components/1Task/1task.jsx";
import { SecondTask } from "./components/2Task/2task.jsx";
import { ThirdTask } from "./components/3Task/3task.jsx";
import { FourthTask } from "./components/4Task/4task.jsx";
function App() {
  return (
    <>
      <FirstTask
        username={user.username}
        tag={user.tag}
        location={user.location}
        avatar={user.avatar}
        stats={user.stats}
      />
      <SecondTask title="Upload stats" stats={data} />
      <SecondTask stats={data} />

      <ThirdTask friends={friends} />
      <FourthTask transactions={transactions} />
    </>
  );
}

export default App;
