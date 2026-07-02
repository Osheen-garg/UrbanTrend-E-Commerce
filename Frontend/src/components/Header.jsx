import { useAuth } from "../context/AuthContext";

function Header() {
  const { user } = useAuth();

  return (
    <header className="bg-white shadow px-8 py-5 flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        Admin Dashboard
      </h1>

      <div className="text-lg font-medium">
        Welcome,
        <span className="font-bold ml-2">
          {user?.name || "Admin"}
        </span>
      </div>

    </header>
  );
}

export default Header;