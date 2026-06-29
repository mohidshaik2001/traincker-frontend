import { useAuthStore } from "@/store/UseAuthStore";
import { Link, useNavigate } from "react-router-dom";
import TrainingLogo from "../assets/workout (2).svg";
import Container from "./containers/Container";
import useCustomizedPlanStore from "@/store/useCustomizedPlanStore";
import { useEffect, useState } from "react";

function Header() {
  const navigate = useNavigate();
  const authStatus = useAuthStore((state) => state.authStatus);
  const logout = useAuthStore((state) => state.logout);
  const populatedCustomizedPlan = useCustomizedPlanStore(
    (state) => state.populatedCustomizedPlan,
  );
  const [displayPlan, setDisplayPlan] = useState(false);

  useEffect(() => {
    if (!populatedCustomizedPlan) {
      setDisplayPlan(false);
    } else {
      setDisplayPlan(true);
    }
  }, [populatedCustomizedPlan]);

  const navItems = [
    {
      name: "Home",
      path: "/",
      active: true,
    },
    { name: "Food", path: "/global-food-search", active: true },
    { name: "Supplement", path: "/global-supplement-search", active: true },
    { name: "Exercise", path: "/global-exercise-search", active: true },
    {
      name: "Login",
      path: "/login",
      active: !authStatus,
    },
    {
      name: "signup",
      path: "/signup",
      active: !authStatus,
    },
    { name: "Assessment", path: "/intialAssessment", active: authStatus },
    {
      name: "Plan",
      path: "/customizedPlan",
      active: authStatus && displayPlan,
    },
  ];

  const logoutHandler = () => {
    try {
      logout();
      navigate("/");
    } catch (error) {}
  };

  const clickHandler = (path: string) => {
    console.log(`clicked ${path}`);
    navigate(path);
  };
  return (
    <header className="">
      <Container>
        <nav className="max-w-7xl  p-4 mx-auto grid grid-cols-6 border-b-2">
          <div className="flex space-y-6  items-center justify-items-start col-span-4">
            <Link to="/" className="w-1/2  hover:shadow-lg ">
              <img src={TrainingLogo} alt="logo" className="w-2/20 h-1/20" />
            </Link>
          </div>

          <ul className="flex  items-center justify-end  col-span-2">
            {navItems.map((item) =>
              item.active ? (
                <li key={item.name}>
                  <button
                    className="btn-grad  "
                    onClick={() => clickHandler(item.path)}
                  >
                    {item.name}
                  </button>
                </li>
              ) : null,
            )}
            {authStatus && (
              <li>
                <button className="btn-grad" onClick={logoutHandler}>
                  Logout
                </button>
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  );
}

export default Header;
