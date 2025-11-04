import DailyActive from "../component/DailyActive";
import Development from "../component/Development";
import Project from "../component/Project";
import Chart from "../component/Sale";

const Dashboard = () => {
  return (
    <section className="w-full h-auto ">
      <DailyActive />
      <Development />
      <Chart />
      <Project />
    </section>
  );
};

export default Dashboard;
